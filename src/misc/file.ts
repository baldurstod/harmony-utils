/**
 * Get the file content as a base64 string.
 * @param file The file
 * @returns A promise that resolve to a string or null
 */
export const fileToBase64 = (file: File): Promise<string | null> => new Promise(resolve => {
	const reader = new FileReader();
	reader.readAsDataURL(file);
	reader.onload = () => resolve(reader.result as string);
	reader.onerror = () => resolve(null);
});
