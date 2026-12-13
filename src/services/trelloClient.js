const BASE_URL = import.meta.env.VITE_TRELLO_BASE_URL;
const API_KEY = import.meta.env.VITE_TRELLO_API_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;

export async function trelloRequest(endpoint, { method = 'GET', body = null, params = {} } = {}) {
    const url = new URL(`${BASE_URL}${endpoint}`);

    url.searchParams.set('key', API_KEY);
    url.searchParams.set('token', TOKEN);

    Object.entries(params).forEach(([clave, valor]) => {
        if (valor !== undefined && valor !== null) {
            url.searchParams.set(clave, valor);
        }
    });

    const options = {
        method,
        headers:{
            Accept: 'application/json',
        },
    };

    if (body) {
        options.headers['Content-Type'] = 'application/json';
        options.body = JSON.stringify(body);
    }

    const response = await fetch(url.toString(), options);

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Error ${response.status} en ${method} ${endpoint}: ${errorText}`);
    }

    return response.json();

    }