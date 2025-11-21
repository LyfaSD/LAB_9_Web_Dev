

function createPromise() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Promise completed!"), 2000);
    });
}

createPromise().then(message => {
    console.log(message);
});


function randomPromise() {
    return new Promise((resolve, reject) => {
        const isSuccess = Math.random() > 0.5;
        setTimeout(() => {
            if (isSuccess) {
                resolve("Operation successful!");
            } else {
                reject("Operation failed!");
            }
        }, 500);
    });
}

randomPromise()
    .then(message => console.log("\u2713", message))
    .catch(error => console.error("\u2717", error));



function step1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 1: Preparing ingredients");
            resolve("Ingredients ready");
        }, 1000);
    });
}

function step2(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 2: Cooking");
            resolve("Food cooked");
        }, 1000);
    });
}

function step3(previousResult) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Step 3: Plating");
            resolve("Meal ready!");
        }, 1000);
    });
}

step1()
    .then(step2)
    .then(step3)
    .then(finalResult => {
        console.log("Final result:", finalResult);
    });



function loadUsers() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Alice", "Bob", "Charlie"]);
        }, 2000);
    });
}

function loadPosts() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Post One", "Post Two", "Post Three"]);
        }, 1000);
    });
}

function loadComments() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(42);
        }, 1500);
    });
}

Promise.all([loadUsers(), loadPosts(), loadComments()])
    .then(([users, posts, comments]) => {
        console.log("Users:", users.join(", "));
        console.log("Posts:", posts);
        console.log("Comments:", comments);
    });
