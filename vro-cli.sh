#!/bin/bash

# ==============================================================================
# vRealize/Aria Orchestrator CLI Wrapper (vro-cli.sh)
# 
# Ett verktyg för att skapa, hämta, bygga och ladda upp vRO-paket genom att 
# använda VMware:s vropkg-verktyg och curl, för att kringgå problem med Maven.
# ==============================================================================

# --- Hjälpfunktioner ---

# Läs egenskap från global Maven (pom.xml eller settings.xml) och filtrera varningar
get_mvn_prop() {
    local prop=$1
    local profile=$2
    local value
    
    if [ -n "$profile" ]; then
        value=$(mvn help:evaluate -P "$profile" -Dexpression="$prop" -q -DforceStdout 2>/dev/null | sed '/^\[/d' | tr -d '\r\n')
    else
        value=$(mvn help:evaluate -Dexpression="$prop" -q -DforceStdout 2>/dev/null | sed '/^\[/d' | tr -d '\r\n')
    fi
    
    if [ "$value" == "null" ] || [ -z "$value" ]; then
        echo ""
    else
        echo "$value"
    fi
}

# Läs egenskap specifikt från ett projekts pom.xml
get_project_mvn_prop() {
    local prop=$1
    local pdir=$2
    local value
    
    value=$(mvn -f "$pdir/pom.xml" help:evaluate -Dexpression="$prop" -q -DforceStdout 2>/dev/null | sed '/^\[/d' | tr -d '\r\n')
    
    if [ "$value" == "null" ] || [ -z "$value" ]; then
        echo ""
    else
        echo "$value"
    fi
}

# Ladda in miljökonfiguration från Maven
load_maven_config() {
    local profile=$1
    echo "Läser in vRO-miljökonfiguration från Maven (Profil: ${profile})..."
    VCF_AUTH_HOST=$(get_mvn_prop "vro.authHost" "$profile")
    VRO_HOST=$(get_mvn_prop "vro.host" "$profile")
    TENANT=$(get_mvn_prop "vro.tenant" "$profile")
    REFRESH_TOKEN=$(get_mvn_prop "vro.refresh.token" "$profile")

    if [ -z "$VRO_HOST" ] || [ -z "$REFRESH_TOKEN" ]; then
        echo "Fel: Kunde inte läsa in 'vro.host' eller 'vro.refresh.token' från Maven."
        echo "Kontrollera att de är definierade i din settings.xml eller pom.xml för profilen '$profile'."
        exit 1
    fi
}

# Hitta vropkg dynamiskt utifrån projektets sökväg (Krävs för pull)
resolve_vropkg() {
    local pdir=$1
    
    if [ -f "${pdir}/../actions/node_modules/.bin/vropkg" ]; then
        VROPKG_PATH="${pdir}/../actions/node_modules/.bin/vropkg"
    elif [ -f "${pdir}/../workflows/node_modules/.bin/vropkg" ]; then
        VROPKG_PATH="${pdir}/../workflows/node_modules/.bin/vropkg"
    elif [ -f "${pdir}/actions/node_modules/.bin/vropkg" ]; then
        VROPKG_PATH="${pdir}/actions/node_modules/.bin/vropkg"
    elif [ -f "${pdir}/workflows/node_modules/.bin/vropkg" ]; then
        VROPKG_PATH="${pdir}/workflows/node_modules/.bin/vropkg"
    elif [ -f "${pdir}/node_modules/.bin/vropkg" ]; then
        VROPKG_PATH="${pdir}/node_modules/.bin/vropkg"
    else
        echo "Fel: 'vropkg' hittades inte relativt till '${pdir}'."
        echo "Tips: Eftersom du inte har byggt projektet ännu, saknas beroendena."
        echo "Kör '$0 build ${pdir}' först, så laddar Maven ner vropkg automatiskt!"
        exit 1
    fi
}

# Visa hjälpmeny
show_help() {
    echo "Användning: $0 {create|pull|build|push|dump} [argument...]"
    echo ""
    echo "Kommandon:"
    echo "  create <projektnamn> <groupId>  - Skapar en ny projektstruktur via Maven."
    echo "  pull   <projektmapp> <profil>   - Hämtar paket från vRO och serialiserar till JS/XML."
    echo "  build  <projektmapp>            - Bygger koden lokalt via Maven (hämtar även vropkg)."
    echo "  push   <projektmapp> <profil>   - Bygger paketet och laddar upp det till vRO."
    echo "  dump   <projektmapp> <profil>   - Skriver ut inlästa variabler från Maven (felsökning)."
    echo ""
    echo "Exempel:"
    echo "  $0 create dummy se.mycompany"
    echo "  $0 pull dummy sdemo"
    echo "  $0 build dummy"
    echo "  $0 push dummy sdemo"
    echo "  $0 dump dummy sdemo"
}

# Verifiera argument
validate_args() {
    local expected=$1
    local actual=$2
    if [ "$actual" -lt "$expected" ]; then
        echo "Fel: För få argument för kommandot."
        show_help
        exit 1
    fi
}

# Verifiera beroenden
check_dependencies() {
    if ! command -v curl &> /dev/null; then
        echo "Fel: 'curl' hittades inte. Det krävs för API-anrop."
        exit 1
    fi
    if ! command -v mvn &> /dev/null; then
        echo "Fel: 'mvn' (Maven) hittades inte. Det krävs för att läsa konfiguration och bygga projekt."
        exit 1
    fi
}

# Hämta Bearer-token från Aria Automation
get_token() {
    local response
    response=$(curl -k -s -X POST "https://$VCF_AUTH_HOST/tm/oauth/tenant/$TENANT/token" \
         -H "Content-Type: application/x-www-form-urlencoded" \
         -d "grant_type=refresh_token&refresh_token=$REFRESH_TOKEN")
    
    if command -v jq &> /dev/null; then
        echo "$response" | jq -r .access_token
    else
        echo "$response" | grep -o '"access_token":"[^"]*"' | cut -d'"' -f4
    fi
}

# Centraliserad bygglogik via Maven
do_build() {
    local project_dir=$1
    
    if [ ! -d "$project_dir" ]; then
        echo "Fel: Katalog '$project_dir' hittades inte."
        exit 1
    fi

    echo "Bygger projektet via Maven (clean package)..."
    mvn -f "$project_dir/pom.xml" clean package
    
    if [ $? -ne 0 ]; then
        echo "Fel: Maven-bygget misslyckades. Se loggen ovan för detaljer."
        exit 1
    fi
    echo "Bygge slutfört!"
}

# --- Huvudlogik (Command Handler) ---

if [ -z "$1" ]; then
    show_help
    exit 1
fi
check_dependencies

case "$1" in
    create)
        validate_args 3 $#
        PROJECT_NAME=$2
        GROUP_ID=$3
        
        echo "Skapar projekt: ${PROJECT_NAME} (GroupId: ${GROUP_ID})..."
        mvn archetype:generate -B \
            -DinteractiveMode=false \
            -DarchetypeGroupId=com.vmware.pscoe.o11n.archetypes \
            -DarchetypeArtifactId=package-mixed-archetype \
            -DgroupId="${GROUP_ID}" \
            -DartifactId="${PROJECT_NAME}" \
            -DworkflowsPath="${PROJECT_NAME}"
        
        if [ $? -eq 0 ]; then
            echo "Projektet '${PROJECT_NAME}' skapades framgångsrikt."
        else
            echo "Ett fel uppstod när Maven försökte skapa projektet."
            exit 1
        fi
        ;;

    dump)
        validate_args 3 $#
        PROJECT_DIR=$2
        PROFILE_NAME=$3
        
        if [ ! -d "$PROJECT_DIR" ]; then
            echo "Fel: Projektkatalogen '$PROJECT_DIR' existerar inte."
            exit 1
        fi
        
        load_maven_config "$PROFILE_NAME"

        echo "Läser in projektinformation från pom.xml..."
        ROOT_GROUP=$(get_project_mvn_prop "project.groupId" "$PROJECT_DIR")
        ROOT_ART=$(get_project_mvn_prop "project.artifactId" "$PROJECT_DIR")
        ROOT_VER=$(get_project_mvn_prop "project.version" "$PROJECT_DIR")
        
        echo ""
        echo "--- Dump av miljövariabler ---"
        echo "Projektmapp   : $PROJECT_DIR"
        echo "Profil        : $PROFILE_NAME"
        echo "GroupId       : $ROOT_GROUP"
        echo "ArtifactId    : $ROOT_ART"
        echo "Version       : $ROOT_VER"
        echo "VCF_AUTH_HOST : $VCF_AUTH_HOST"
        echo "VRO_HOST      : $VRO_HOST"
        echo "TENANT        : $TENANT"
        echo "REFRESH_TOKEN : [DOLT, längd: ${#REFRESH_TOKEN}]"
        
        if [ -f "$PROJECT_DIR/actions/pom.xml" ]; then
            ACT_GROUP=$(get_project_mvn_prop "project.groupId" "$PROJECT_DIR/actions")
            ACT_ART=$(get_project_mvn_prop "project.artifactId" "$PROJECT_DIR/actions")
            ACT_VER=$(get_project_mvn_prop "project.version" "$PROJECT_DIR/actions")
            echo "--- Actions Modul ---"
            echo "  GroupId     : $ACT_GROUP"
            echo "  ArtifactId  : $ACT_ART"
            echo "  Version     : $ACT_VER"
        fi

        if [ -f "$PROJECT_DIR/workflows/pom.xml" ]; then
            WF_GROUP=$(get_project_mvn_prop "project.groupId" "$PROJECT_DIR/workflows")
            WF_ART=$(get_project_mvn_prop "project.artifactId" "$PROJECT_DIR/workflows")
            WF_VER=$(get_project_mvn_prop "project.version" "$PROJECT_DIR/workflows")
            echo "--- Workflows Modul ---"
            echo "  GroupId     : $WF_GROUP"
            echo "  ArtifactId  : $WF_ART"
            echo "  Version     : $WF_VER"
        fi
        echo "------------------------------"
        ;;

    pull)
        validate_args 3 $#
        PROJECT_DIR=$2
        PROFILE_NAME=$3
        
        if [ ! -d "$PROJECT_DIR" ]; then
            echo "Fel: Projektkatalogen '$PROJECT_DIR' existerar inte."
            exit 1
        fi

        resolve_vropkg "$PROJECT_DIR"
        load_maven_config "$PROFILE_NAME"

        echo "Hämtar token för autentisering..."
        TOKEN=$(get_token)
        if [ -z "$TOKEN" ] || [ "$TOKEN" == "null" ]; then
            echo "Fel: Kunde inte hämta access_token."
            exit 1
        fi

        # 1. Skapa array för moduler att hantera
        MODULES=()
        echo "Letar efter moduler i projektet..."
        
        if [ -f "$PROJECT_DIR/actions/pom.xml" ]; then
            MODULES+=("$PROJECT_DIR/actions")
        fi
        if [ -f "$PROJECT_DIR/workflows/pom.xml" ]; then
            MODULES+=("$PROJECT_DIR/workflows")
        fi
        
        # Fallback till root om inga undermappar finns
        if [ ${#MODULES[@]} -eq 0 ]; then
            MODULES+=("$PROJECT_DIR")
        fi

        DOWNLOAD_DIR="${PROJECT_DIR}/target"
        mkdir -p "$DOWNLOAD_DIR"

        # 2. Loopa igenom och hämta källkoden för varje modul
        for MODULE_DIR in "${MODULES[@]}"; do
            echo "--------------------------------------------------------"
            echo "Bearbetar modul: $MODULE_DIR"
            
            GROUP_ID=$(get_project_mvn_prop "project.groupId" "$MODULE_DIR")
            ARTIFACT_ID=$(get_project_mvn_prop "project.artifactId" "$MODULE_DIR")
            VERSION=$(get_project_mvn_prop "project.version" "$MODULE_DIR")

            if [ -z "$GROUP_ID" ] || [ -z "$ARTIFACT_ID" ]; then
                 echo "Varning: Kunde inte läsa in metadata från POM i $MODULE_DIR. Hoppar över."
                 continue
            fi
            
            PACKAGE_NAME="${GROUP_ID}.${ARTIFACT_ID}-${VERSION}"
            DOWNLOAD_FILE="${DOWNLOAD_DIR}/${PACKAGE_NAME}.package"

            echo "Hämtar paket '${PACKAGE_NAME}' från ${VRO_HOST}..."
            HTTP_CODE=$(curl -k -s -w "%{http_code}" -X GET "https://$VRO_HOST/vco/api/packages/$PACKAGE_NAME" \
                 -H "Authorization: Bearer $TOKEN" \
                 -H "Accept: application/zip" \
                 -o "$DOWNLOAD_FILE")
                 
            if [ "$HTTP_CODE" != "200" ]; then
                 echo "Fel: Kunde inte ladda ner paketet (HTTP $HTTP_CODE). Finns paketet på servern?"
                 exit 1
            fi

            echo "Serialiserar paketet till källkod..."
            $VROPKG_PATH --in flat --out js \
                --srcPath "$DOWNLOAD_FILE" \
                --destPath "$MODULE_DIR" \
                --version "$VERSION" \
                --artifactId "$ARTIFACT_ID" \
                --groupId "$GROUP_ID" \
                --keyPass "VMware1!"
                
            # --- NY SMART INTERAKTIV STÄDNING ---

            if [[ "$MODULE_DIR" == *"workflows" ]]; then
                MISPLACED_FILES=$(find "$MODULE_DIR/src/main/resources" -type f -name "*.js" -not -path "*/ResourceElement/*" 2>/dev/null)
                if [ -n "$MISPLACED_FILES" ]; then
                    echo "---"
                    echo "Varning: Hittade .js-filer (Actions) inbakade i workflows-paketet!"
                    echo "Detta händer ofta när vRO automatiskt exporterar beroenden."
                    GLOBAL_ACTION=""
                    
                    while IFS= read -r FILE; do
                        [ -z "$FILE" ] && continue
                        REL_PATH="${FILE#$MODULE_DIR/src/main/resources/}"
                        TARGET_PATH="$PROJECT_DIR/actions/src/main/resources/$REL_PATH"

                        if [ -n "$GLOBAL_ACTION" ]; then
                            CHOICE=$GLOBAL_ACTION
                        else
                            echo ""
                            echo "Fil: $REL_PATH"
                            # Tvinga läsning från terminalen istället för stdin-pipen
                            while true; do
                                read -p "Åtgärd? [m]ove, [d]elete, [k]eep | Alla: [ma], [da], [ka] : " input < /dev/tty
                                case "$input" in
                                    m|d|k|ma|da|ka) CHOICE=$input; break ;;
                                    *) echo "Ogiltigt val: '$input', försök igen." ;;
                                esac
                            done
                        fi

                        # Sätt global åtgärd för "alla"-val
                        case $CHOICE in
                            ma) GLOBAL_ACTION="ma"; CHOICE="m" ;;
                            da) GLOBAL_ACTION="da"; CHOICE="d" ;;
                            ka) GLOBAL_ACTION="ka"; CHOICE="k" ;;
                        esac

                        # Utför valet
                        case $CHOICE in
                            m)
                                echo "  -> Flyttar till actions-modulen..."
                                mkdir -p "$(dirname "$TARGET_PATH")"
                                mv "$FILE" "$TARGET_PATH"
                                ;;
                            d)
                                echo "  -> Raderar fil..."
                                rm -f "$FILE"
                                ;;
                            k)
                                echo "  -> Behåller."
                                ;;
                        esac
                    done <<< "$MISPLACED_FILES"
                    
                    # Städa upp tomma mappar som lämnats kvar efter flytt/radering
                    find "$MODULE_DIR/src/main/resources" -type d -empty -delete 2>/dev/null
                fi
            elif [[ "$MODULE_DIR" == *"actions" ]]; then
                for DIR_NAME in "Workflow" "Configuration" "ResourceElement"; do
                    if [ -d "$MODULE_DIR/src/main/resources/$DIR_NAME" ]; then
                        echo "---"
                        echo "Varning: Hittade mappen '$DIR_NAME' felplacerad i actions-paketet!"
                        while true; do
                            read -p "Åtgärd för hela $DIR_NAME-mappen? [m]ove, [d]elete, [k]eep : " input < /dev/tty
                            case $input in
                                m)
                                    TARGET_PATH="$PROJECT_DIR/workflows/src/main/resources/$DIR_NAME"
                                    echo "  -> Flyttar till workflows-modulen..."
                                    mkdir -p "$TARGET_PATH"
                                    # Kopierar över och raderar källan för säker flytt mellan moduler
                                    cp -r "$MODULE_DIR/src/main/resources/$DIR_NAME/"* "$TARGET_PATH/" 2>/dev/null || true
                                    rm -rf "$MODULE_DIR/src/main/resources/$DIR_NAME"
                                    break ;;
                                d)
                                    echo "  -> Raderar mappen..."
                                    rm -rf "$MODULE_DIR/src/main/resources/$DIR_NAME"
                                    break ;;
                                k)
                                    echo "  -> Behåller mappen."
                                    break ;;
                                *) echo "Ogiltigt val." ;;
                            esac
                        done
                    fi
                done
            fi
            # -------------------------

            echo "Klart! Källkoden för $ARTIFACT_ID är uppdaterad."
        done
        
        echo "--------------------------------------------------------"
        echo "Pull slutförd. Alla moduler har uppdaterats från vRO!"
        ;;

    build)
        validate_args 2 $#
        PROJECT_DIR=$2
        do_build "$PROJECT_DIR"
        ;;

    push)
        validate_args 3 $#
        PROJECT_DIR=$2
        PROFILE_NAME=$3
        
        if [ ! -d "$PROJECT_DIR" ]; then
            echo "Fel: Projektkatalogen '$PROJECT_DIR' existerar inte."
            exit 1
        fi

        load_maven_config "$PROFILE_NAME"

        # 1. Bygg projektet
        do_build "$PROJECT_DIR"

        echo "Hämtar token för autentisering..."
        TOKEN=$(get_token)
        if [ -z "$TOKEN" ] || [ "$TOKEN" == "null" ]; then
            echo "Fel: Kunde inte hämta access_token."
            exit 1
        fi
        
        # 2. Skapa array för att lagra de exakta paketfilerna vi förväntar oss
        PACKAGE_FILES=()
        echo "Beräknar paketnamn från Maven-variabler..."

        if [ -f "$PROJECT_DIR/actions/pom.xml" ]; then
            ACT_GROUP=$(get_project_mvn_prop "project.groupId" "$PROJECT_DIR/actions")
            ACT_ART=$(get_project_mvn_prop "project.artifactId" "$PROJECT_DIR/actions")
            ACT_VER=$(get_project_mvn_prop "project.version" "$PROJECT_DIR/actions")
            ACT_FILE="$PROJECT_DIR/actions/target/${ACT_GROUP}.${ACT_ART}-${ACT_VER}.package"
            
            if [ -f "$ACT_FILE" ]; then
                PACKAGE_FILES+=("$ACT_FILE")
            fi
        fi

        if [ -f "$PROJECT_DIR/workflows/pom.xml" ]; then
            WF_GROUP=$(get_project_mvn_prop "project.groupId" "$PROJECT_DIR/workflows")
            WF_ART=$(get_project_mvn_prop "project.artifactId" "$PROJECT_DIR/workflows")
            WF_VER=$(get_project_mvn_prop "project.version" "$PROJECT_DIR/workflows")
            WF_FILE="$PROJECT_DIR/workflows/target/${WF_GROUP}.${WF_ART}-${WF_VER}.package"
            
            if [ -f "$WF_FILE" ]; then
                PACKAGE_FILES+=("$WF_FILE")
            fi
        fi

        if [ ${#PACKAGE_FILES[@]} -eq 0 ]; then
            ROOT_GROUP=$(get_project_mvn_prop "project.groupId" "$PROJECT_DIR")
            ROOT_ART=$(get_project_mvn_prop "project.artifactId" "$PROJECT_DIR")
            ROOT_VER=$(get_project_mvn_prop "project.version" "$PROJECT_DIR")
            ROOT_FILE="$PROJECT_DIR/target/${ROOT_GROUP}.${ROOT_ART}-${ROOT_VER}.package"
            
            if [ -f "$ROOT_FILE" ]; then
                PACKAGE_FILES+=("$ROOT_FILE")
            fi
        fi

        if [ ${#PACKAGE_FILES[@]} -eq 0 ]; then
             echo "Fel: Hittade inga förväntade .package-filer i target-mapparna. Byggdes paketen korrekt?"
             exit 1
        fi
        
        # 3. Loopa igenom och ladda upp (Använder Multipart form-data)
        for PACKAGE_FILE in "${PACKAGE_FILES[@]}"; do
            echo "--------------------------------------------------------"
            echo "Pushar paket: $(basename "$PACKAGE_FILE")"
            
            RESPONSE=$(curl -k -s -w "%{http_code}" -o /dev/null -X POST "https://$VRO_HOST/vco/api/packages?overwrite=true" \
                 -H "Authorization: Bearer $TOKEN" \
                 -F "file=@$PACKAGE_FILE")
                 
            # 202 = Accepted (används ofta vid import av större paket)
            if [ "$RESPONSE" == "200" ] || [ "$RESPONSE" == "201" ] || [ "$RESPONSE" == "202" ] || [ "$RESPONSE" == "204" ]; then
                echo "Resultat: Framgångsrikt (HTTP $RESPONSE)"
            else
                echo "Fel vid uppladdning. HTTP-status: $RESPONSE"
                exit 1
            fi
        done
        
        echo "--------------------------------------------------------"
        echo "Alla paket har laddats upp!"
        ;;

    *)
        echo "Kommando '$1' är ogiltigt."
        show_help
        exit 1
        ;;
esac
