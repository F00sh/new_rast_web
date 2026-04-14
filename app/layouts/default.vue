<template>
    <div class="layout">
        <header class="header">
            <nav>
                <NuxtLink to="/">Home</NuxtLink>
                <NuxtLink to="/about">About</NuxtLink>
            </nav>
        </header>
        
        <main class="main">
            <slot />
        </main>
        
        <footer class="footer">
            <p>&copy; {{ new Date().getFullYear() }} My App</p>
        </footer>
    </div>
</template>

<style scoped>
.layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.header {
    padding: 1rem;
    background-color: #f5f5f5;
}

.header nav {
    display: flex;
    gap: 1rem;
}

.main {
    flex: 1;
    padding: 1rem;
}

.footer {
    padding: 1rem;
    background-color: #f5f5f5;
    text-align: center;
}
</style>