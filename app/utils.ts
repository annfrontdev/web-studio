import type { RouteParamsRaw } from 'vue-router'

export function generateID() {
    return self.crypto.randomUUID();
}

/**
 * Безопасно получает параметр из route.params
 * @param param Параметр из route.params
 * @param name Название параметра (для ошибок)
 * @returns string
 */
export function getParam(param: string | string[] | undefined, name?: string): string {
    if (!param) {
        throw new Error(`Route param${name ? ` "${name}"` : ''} is missing`)
    }

    if (Array.isArray(param)) {
        if (!param[0]) {
            throw new Error(`Route param${name ? ` "${name}"` : ''} is missing`)
        }
        return param[0]
    }

    return param
}
