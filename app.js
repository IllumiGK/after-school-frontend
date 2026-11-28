const { createApp } = Vue;

const myApp = createApp({
    data() {
        return {
            siteName: "BrightPath Learning",
            message: "Discover your next after-school lesson",
            location: "London.",
            lesson: {
                id: 1001,
                subject: "Mathematics",
                location: "Hendon",
                price: 35,
                spaces: 5,
                icon: "fa-calculator"
            }
        };
    }
});

myApp.mount("#app");