/**
 * Updates a SOAP host with a preferred endpoint address. The new endpoint address will be used when sending and receiving SOAP messages instead of the endpoint addresses defined within the WSDL.
 * @param {SOAP:Host} soapHost - SOAP host to update with a preferred endpoint address.
 * @param {string} endpointURL - Preferred endpoint address to use when sending and receiving SOAP messages.
 *
 * @return {SOAP:Host}
 */
(function (soapHost, endpointURL) {
    System.log("Setting endpoint URL: " + endpointURL + "  for host: " + soapHost);

    soapHost.preferredEndpointURL = endpointURL;
    soapHost = SOAPHostManager.updateHost(soapHost);

    System.log("SOAP host '" + soapHost + "' updated with preferred endpoint URL: " + endpointURL);
    return soapHost;
});
