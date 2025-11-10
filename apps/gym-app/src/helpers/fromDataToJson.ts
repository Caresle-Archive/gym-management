// helpers/form-data-to-json.ts

/**
 * Converts FormData to a plain JSON object (first level only)
 * @param formData - The FormData object to convert
 * @param options - Optional configuration
 * @returns Plain object with form data
 */
export function formDataToJson<T = Record<string, any>>(
	formData: FormData,
	options?: {
		excludeFiles?: boolean // Skip File objects
		excludeEmpty?: boolean // Skip empty strings
	},
): T {
	const json: Record<string, any> = {}

	formData.forEach((value, key) => {
		// Skip files if requested
		if (options?.excludeFiles && value instanceof File) {
			return
		}

		// Skip empty strings if requested
		if (options?.excludeEmpty && value === "") {
			return
		}

		// Handle multiple values with same key (e.g., checkboxes)
		if (json.hasOwnProperty(key)) {
			// Convert to array if not already
			if (!Array.isArray(json[key])) {
				json[key] = [json[key]]
			}
			json[key].push(value)
		} else {
			json[key] = value
		}
	})

	return json as T
}
