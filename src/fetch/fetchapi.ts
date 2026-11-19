export type ApiResponse<T> = {
	success: boolean,
	error?: string,
	error_18n?: string,
	result?: T,
}

export async function fetchApi<T>(host: string, action: string, version: number, params: object = {}): Promise<{ requestId: string, response: ApiResponse<T> }> {
	const requestId = crypto.randomUUID();
	const response = await fetch(new URL('/api', host), {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			'X-Request-ID': requestId,
		},
		body: JSON.stringify(
			{
				action: action,
				version: version,
				params: params,
			}
		),
	});

	return { requestId: requestId, response: await response.json() as ApiResponse<T> };
}
