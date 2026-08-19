/**
 * Strip directory from filenames.
 * @param {Path} fileName
 *
 * @return {Path}
 */
(function (fileName) {
	if ( fileName != null )  {
		var index = fileName.lastIndexOf( "/" );
		return fileName.substring( index+1, fileName.length );
	}
	return null;
});
