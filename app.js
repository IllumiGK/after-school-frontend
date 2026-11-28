const { createApp } = Vue;

const myApp = createApp({
    data() {
        return {
            siteName: "BrightPath Learning",
            message: "Discover your next after-school lesson",
            location: "London."
        };
    }
});

myApp.mount("#app");