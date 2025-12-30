const PREFIX = 'myapp:';

export const storage = {
    async set(key: string, value: any) {
        try {
            localStorage.setItem(PREFIX + key, JSON.stringify(value))
        } catch (error) {
            console.log('Sorry, we cant save it');
        }
    },
    async get(key: string) {
        try {
            const r = localStorage.getItem(PREFIX + key)
            return r ? JSON.parse(r) : null
        } catch (error) {
            console.log('Sorry, we cant get it');
            return null;
        }
    },
    async removeItem(key: string) {
        try {
            localStorage.removeItem(PREFIX + key)
        } catch (error) {
            console.log('Sorry, we cant remove it');
            return null;
        }
    },
    async clearStorage() {
        try {
            localStorage.clear()
        } catch (error) {
            console.log('Sorry, we cant clear it');
        }
    },

}
