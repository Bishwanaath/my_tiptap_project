export default {
    optimizeDeps: {
        exclude: ['@floating-ui/dom']
    },
    build: {
        rollupOptions: {
            external: ['@floating-ui/dom']
        }
    }
}