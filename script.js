/* =========================================
   FOCUSFLOW
   JavaScript
   ========================================= */


/* =========================================
   FOCUS DATA
   ========================================= */

const focusData = {

    portfolio: {
        title: "Finish Portfolio",

        progress: 65,

        tasks: [
            {
                title: "Polish homepage",
                completed: true
            },
            {
                title: "Add project details",
                completed: true
            },
            {
                title: "Deploy website",
                completed: false
            }
        ]
    },

    interview: {
        title: "Prepare Interview",

        progress: 75,

        tasks: [
            {
                title: "Revise Trees",
                completed: true
            },
            {
                title: "Revise Graphs",
                completed: true
            },
            {
                title: "Solve 3 Problems",
                completed: false
            }
        ]
    },

    dsa: {
        title: "Study DSA",

        progress: 60,

        tasks: [
            {
                title: "Revise Arrays",
                completed: true
            },
            {
                title: "Practice Linked Lists",
                completed: false
            },
            {
                title: "Solve 2 Problems",
                completed: false
            }
        ]
    }

};


/* =========================================
   DOM ELEMENTS
   ========================================= */

const focusOptions =
    document.querySelectorAll(".focus-option");

const focusTitle =
    document.getElementById("focusTitle");

const focusProgress =
    document.getElementById("focusProgress");

const focusPercentage =
    document.getElementById("focusPercentage");

const taskList =
    document.getElementById("taskList");

const sessionButton =
    document.getElementById("sessionButton");

const heroFocusButton =
    document.getElementById("heroFocusButton");

const ctaFocusButton =
    document.getElementById("ctaFocusButton");

const sessionOverlay =
    document.getElementById("sessionOverlay");

const sessionTitle =
    document.getElementById("sessionTitle");

const timerDisplay =
    document.getElementById("timer");

const pauseButton =
    document.getElementById("pauseButton");

const endSessionButton =
    document.getElementById("endSessionButton");

const closeSession =
    document.getElementById("closeSession");

const sessionMessage =
    document.getElementById("sessionMessage");

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const navLinks =
    document.getElementById("navLinks");

const brandLogo =
    document.getElementById("brandLogo");


/* =========================================
   CURRENT FOCUS
   ========================================= */

let currentFocus = "interview";


/* =========================================
   UPDATE FOCUS DASHBOARD
   ========================================= */

function updateFocus(focusKey) {

    const selectedFocus = focusData[focusKey];

    if (!selectedFocus) {
        return;
    }

    currentFocus = focusKey;

    focusTitle.textContent =
        selectedFocus.title;

    focusProgress.style.width =
        `${selectedFocus.progress}%`;

    focusPercentage.textContent =
        `${selectedFocus.progress}%`;


    taskList.innerHTML = "";


    selectedFocus.tasks.forEach(task => {

        const taskElement =
            document.createElement("div");

        taskElement.className =
            task.completed
                ? "task completed"
                : "task";


        const check =
            document.createElement("span");

        check.className =
            task.completed
                ? "task-check"
                : "task-check empty";

        check.textContent =
            task.completed
                ? "✓"
                : "○";


        const taskText =
            document.createElement("span");

        taskText.textContent =
            task.title;


        taskElement.appendChild(check);

        taskElement.appendChild(taskText);

        taskList.appendChild(taskElement);

    });


    /* Update active focus button */

    focusOptions.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.focus === focusKey
        );

    });

}


/* =========================================
   FOCUS SELECTOR EVENTS
   ========================================= */

focusOptions.forEach(button => {

    button.addEventListener("click", () => {

        const focusKey =
            button.dataset.focus;

        updateFocus(focusKey);

    });

});


/* =========================================
   FOCUS SESSION
   ========================================= */

let timerSeconds = 25 * 60;

let timerInterval = null;

let isPaused = false;


/* Format seconds into MM:SS */

function formatTime(seconds) {

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        seconds % 60;


    return `${String(minutes).padStart(2, "0")}:${String(
        remainingSeconds
    ).padStart(2, "0")}`;

}


/* Update timer display */

function updateTimerDisplay() {

    timerDisplay.textContent =
        formatTime(timerSeconds);

}


/* Start timer */

function startTimer() {

    clearInterval(timerInterval);


    timerInterval = setInterval(() => {

        if (isPaused) {
            return;
        }


        if (timerSeconds <= 0) {

            clearInterval(timerInterval);

            timerInterval = null;

            sessionMessage.textContent =
                "Session complete. Nice work.";

            pauseButton.textContent =
                "Completed";

            pauseButton.disabled = true;

            return;
        }


        timerSeconds--;

        updateTimerDisplay();

    }, 1000);

}


/* =========================================
   OPEN FOCUS SESSION
   ========================================= */

function openFocusSession() {

    const selectedFocus =
        focusData[currentFocus];


    sessionTitle.textContent =
        selectedFocus.title;


    timerSeconds = 25 * 60;

    isPaused = false;

    pauseButton.disabled = false;

    pauseButton.textContent = "Pause";

    sessionMessage.textContent =
        "Stay with one thing at a time.";


    updateTimerDisplay();


    sessionOverlay.classList.add("active");

    sessionOverlay.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.style.overflow =
        "hidden";


    startTimer();

}


/* =========================================
   CLOSE FOCUS SESSION
   ========================================= */

function closeFocusSession() {

    clearInterval(timerInterval);

    timerInterval = null;

    sessionOverlay.classList.remove("active");

    sessionOverlay.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.style.overflow =
        "";

}


/* =========================================
   SESSION BUTTON
   ========================================= */

sessionButton.addEventListener(
    "click",
    openFocusSession
);


/* =========================================
   HERO CTA
   ========================================= */

heroFocusButton.addEventListener(
    "click",
    openFocusSession
);


/* =========================================
   FINAL CTA
   ========================================= */

ctaFocusButton.addEventListener(
    "click",
    openFocusSession
);


/* =========================================
   PAUSE / RESUME
   ========================================= */

pauseButton.addEventListener(
    "click",
    () => {

        if (timerSeconds <= 0) {
            return;
        }


        isPaused = !isPaused;


        pauseButton.textContent =
            isPaused
                ? "Resume"
                : "Pause";


        sessionMessage.textContent =
            isPaused
                ? "Session paused."
                : "Stay with one thing at a time.";

    }
);


/* =========================================
   END SESSION
   ========================================= */

endSessionButton.addEventListener(
    "click",
    closeFocusSession
);


/* =========================================
   CLOSE SESSION
   ========================================= */

closeSession.addEventListener(
    "click",
    closeFocusSession
);


/* =========================================
   CLICK OUTSIDE MODAL
   ========================================= */

sessionOverlay.addEventListener(
    "click",
    event => {

        if (event.target === sessionOverlay) {

            closeFocusSession();

        }

    }
);


/* =========================================
   ESCAPE KEY
   ========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            sessionOverlay.classList.contains("active")
        ) {

            closeFocusSession();

        }

    }
);


/* =========================================
   MOBILE NAVIGATION
   ========================================= */

mobileMenuButton.addEventListener(
    "click",
    () => {

        const isOpen =
            navLinks.classList.toggle("active");


        mobileMenuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

    }
);


/* Close mobile menu after navigation */

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        mobileMenuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


/* =========================================
   SCROLL REVEAL
   ========================================= */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =========================================
   EASTER EGG
   ========================================= */

let logoClickCount = 0;

let logoClickTimer;


brandLogo.addEventListener(
    "click",
    event => {

        logoClickCount++;


        clearTimeout(logoClickTimer);


        logoClickTimer = setTimeout(
            () => {

                logoClickCount = 0;

            },
            1500
        );


        if (logoClickCount === 5) {

            event.preventDefault();

            logoClickCount = 0;


            showFocusModeMessage();

        }

    }
);


/* =========================================
   EASTER EGG MESSAGE
   ========================================= */

function showFocusModeMessage() {

    const message =
        document.createElement("div");

    message.textContent =
        "You found focus mode. ☕";


    message.style.position =
        "fixed";

    message.style.left =
        "50%";

    message.style.bottom =
        "30px";

    message.style.transform =
        "translateX(-50%)";

    message.style.padding =
        "13px 20px";

    message.style.background =
        "#111827";

    message.style.color =
        "#ffffff";

    message.style.borderRadius =
        "999px";

    message.style.fontSize =
        "14px";

    message.style.fontWeight =
        "700";

    message.style.zIndex =
        "3000";

    message.style.boxShadow =
        "0 10px 30px rgba(0, 0, 0, 0.18)";


    document.body.appendChild(message);


    setTimeout(() => {

        message.remove();

    }, 3000);

}


/* =========================================
   INITIAL STATE
   ========================================= */

updateFocus("interview");
