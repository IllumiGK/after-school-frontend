const { createApp } = Vue;
const API_URL = "http://localhost:3001";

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
            lessons: []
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
        async fetchLessons() {
            const response = await fetch(API_URL + "/lessons");
            this.lessons = await response.json();
        },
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
        
    },
    created() {
        this.fetchLessons();
    },

});

myApp.mount("#app");