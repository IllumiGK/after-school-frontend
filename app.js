const { createApp } = Vue;

const myApp = createApp({
    data() {
        return {
            siteName: "BrightPath Learning",
            message: "Discover your next after-school lesson",
            location: "London.",
            lessons: [
                {
                    id: 1001,
                    subject: "Mathematics",
                    location: "Finchley",
                    price: 35,
                    spaces: 5,
                    icon: "fa-calculator"
                },
                {
                    id: 1002,
                    subject: "Computer Science",
                    location: "Hendon",
                    price: 50,
                    spaces: 5,
                    icon: "fa-laptop" 
                },
                {
                    id: 1003,
                    subject: "Chemistry",
                    location: "Euston",
                    price: 45,
                    spaces: 5,
                    icon: "fa-flask" 
                }
            ]
        };
    }
});

myApp.mount("#app");