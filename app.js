const { createApp } = Vue;

const myApp = createApp({
    data() {
        return {
            siteName: "BrightPath Learning",
            message: "Discover your next after-school lesson",
            location: "London.",
            sortAttribute: "subject",
            sortOrder: "ascending",
            cart: [],
            displayCart: false,
            customerName: "",
            customerPhone: "",
            orderConfirmed: false,
            lessons: [
                {
                    id: 1001,
                    subject: "Mathematics",
                    location: "Finchley",
                    price: 40,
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
                },
                {
                    id: 1004,
                    subject: "Music",
                    location: "Euston",
                    price: 40,
                    spaces: 5,
                    icon: "fa-music"
                },
                {
                    id: 1005,
                    subject: "Art",
                    location: "Camden",
                    price: 25,
                    spaces: 5,
                    icon: "fa-paint-brush"
                },
                {
                    id: 1006,
                    subject: "English",
                    location: "Hendon",
                    price: 35,
                    spaces: 5,
                    icon: "fa-book"
                },
                {
                    id: 1007,
                    subject: "Physics",
                    location: "Finchley",
                    price: 55,
                    spaces: 5,
                    icon: "fa-magnet"
                },
                {
                    id: 1008,
                    subject: "Geography",
                    location: "Camden",
                    price: 25,
                    spaces: 5,
                    icon: "fa-globe"
                },
                {
                    id: 1009,
                    subject: "History",
                    location: "Euston",
                    price: 40,
                    spaces: 5,
                    icon: "fa-university"
                },
                {
                    id: 1010,
                    subject: "Photography",
                    location: "Hendon",
                    price: 35,
                    spaces: 5,
                    icon: "fa-camera"
                }
            ]
        };
    },
    computed: {
        totalLessons() {
            return this.lessons.length;
        },
        totalSpaces() {
            let spaces = 0;
            for (let i = 0; i < this.lessons.length; i++) {
                spaces += this.lessons[i].spaces;
            } 
            return spaces;
        },
        sortedLessons() {
            const lessonsCopy = [...this.lessons];

            if (this.sortAttribute === "subject") {
                if (this.sortOrder === "ascending") {
                    lessonsCopy.sort((a, b) => a.subject.localeCompare(b.subject));

                    
                }
                else {
                    lessonsCopy.sort((a, b) => b.subject.localeCompare(a.subject));
                }
            }
            else if (this.sortAttribute === "location") {
                if (this.sortOrder === "ascending") {
                    lessonsCopy.sort((a, b) => a.location.localeCompare(b.location));

                    
                }
                else {
                    lessonsCopy.sort((a, b) => b.location.localeCompare(a.location));
                }
            }
            else if (this.sortAttribute === "price") {
                if (this.sortOrder === "ascending") {
                    lessonsCopy.sort((a, b) => a.price - b.price);

                    
                }
                else {
                    lessonsCopy.sort((a, b) => b.price - a.price);
                }
            }
            else if (this.sortAttribute === "spaces") {
                if (this.sortOrder === "ascending") {
                    lessonsCopy.sort((a, b) => a.spaces - b.spaces);

                    
                }
                else {
                    lessonsCopy.sort((a, b) => b.spaces - a.spaces);
                }
            }

            return lessonsCopy;
        },
        cartLessons() {
            return this.lessons.filter(lesson => this.cart.includes(lesson.id));
        },
        cartTotal() {
            let total = 0;
            for (const lesson of this.cartLessons) {
                total += this.subTotal(lesson);
            }
            return total;
        },
        canCheckout() {
            return /^[A-Za-z]+$/.test(this.customerName) && /^[0-9]+$/.test(this.customerPhone) && this.cart.length > 0;
        }
    },
    methods: {
        addToCart(lesson) {
            if (lesson.spaces > 0) {
                this.cart.push(lesson.id);
                lesson.spaces--;
                orderConfirmed = false;
            }
        },
        removeFromCart(lesson) {
            const index = this.cart.indexOf(lesson.id);

            if (index > -1) {
                this.cart.splice(index, 1);
                lesson.spaces++;
            }
            
        },
        canAddToCart(lesson) {
            return lesson.spaces > 0;
        },
        canRemoveFromCart(lesson) {
            return this.cart.includes(lesson.id);
        },
        toggleCart() {
            this.displayCart = !this.displayCart;
        },
        quantityCheck(lesson) {
            return this.cart.filter(id => id === lesson.id).length;
        },
        subTotal(lesson) {
            return (this.quantityCheck(lesson)*lesson.price);
        },
        placeOrder() {
            if (this.canCheckout) {
                this.orderConfirmed = true;
                this.cart = [];
                this.customerName = "";
                this.customerPhone = "";
            }
        },
    }

});

myApp.mount("#app");