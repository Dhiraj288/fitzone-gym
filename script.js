// =========================================
// FITZONE - FINAL SCRIPT.JS
// =========================================



// =========================================
// BMI CALCULATOR
// =========================================

function calculateBMI() {

    let age =
        Number(
            document.getElementById("age").value
        );

    let weight =
        Number(
            document.getElementById("weight").value
        );

    let height =
        Number(
            document.getElementById("height").value
        );

    const resultBox =
        document.getElementById("bmi-result");


    if (
        !age ||
        !weight ||
        !height ||
        age <= 0 ||
        weight <= 0 ||
        height <= 0
    ) {

        resultBox.innerHTML =
            "<p>Please enter a valid age, height and weight.</p>";

        return;
    }


    const heightMeters =
        height / 100;


    const bmi =
        weight /
        (heightMeters * heightMeters);


    let result = `
        <h3>Your BMI: ${bmi.toFixed(1)}</h3>
    `;


    if (age < 18) {

        result += `

            <p>
                For people under 18, BMI is interpreted using
                age- and sex-specific growth charts rather than
                adult BMI categories.
            </p>

            <div class="bmi-info">

                <strong>
                    Healthy Nutrition 🌱
                </strong>

                <p>
                    Focus on regular balanced meals,
                    fruits and vegetables,
                    protein-rich foods,
                    whole grains and water.
                </p>

            </div>

        `;

    } else {

        let category = "";


        if (bmi < 18.5) {

            category = "Below the usual adult BMI range";

        } else if (bmi < 25) {

            category = "Within the usual adult BMI range";

        } else if (bmi < 30) {

            category = "Above the usual adult BMI range";

        } else {

            category = "Well above the usual adult BMI range";
        }


        result += `

            <p>
                ${category}
            </p>

            <div class="bmi-info">

                <strong>
                    Balanced Nutrition 🥗
                </strong>

                <p>
                    BMI is only a screening measure.
                    Aim for regular balanced meals,
                    enough fluids, rest and consistent activity.
                </p>

            </div>

        `;
    }


    resultBox.innerHTML =
        result;
}



// =========================================
// WORKOUT DATA
// =========================================

const workoutPlans = {

    Monday: {

        day: "DAY 1",

        icon: "💪",

        title: "Monday",

        subtitle:
            "Back + Biceps",

        groups: [

            {

                name: "Back",

                exercises: [

                    [
                        "Lat Pulldown",
                        "3 × 10"
                    ],

                    [
                        "Seated Row",
                        "3 × 10"
                    ],

                    [
                        "Back Extension",
                        "3 × 10"
                    ]

                ]
            },

            {

                name: "Biceps",

                exercises: [

                    [
                        "Biceps Curl",
                        "3 × 12"
                    ],

                    [
                        "Hammer Curl",
                        "3 × 12"
                    ],

                    [
                        "Concentration Curl",
                        "3 × 10"
                    ]

                ]
            }

        ]
    },


    Tuesday: {

        day: "DAY 2",

        icon: "🏋️",

        title: "Tuesday",

        subtitle:
            "Chest + Triceps",

        groups: [

            {

                name: "Chest",

                exercises: [

                    [
                        "Push Ups",
                        "3 × 12"
                    ],

                    [
                        "Chest Press",
                        "3 × 10"
                    ],

                    [
                        "Chest Fly",
                        "3 × 12"
                    ]

                ]
            },

            {

                name: "Triceps",

                exercises: [

                    [
                        "Triceps Extension",
                        "3 × 12"
                    ],

                    [
                        "Close-Grip Push Ups",
                        "3 × 10"
                    ],

                    [
                        "Triceps Kickback",
                        "3 × 12"
                    ]

                ]
            }

        ]
    },


    Wednesday: {

        day: "DAY 3",

        icon: "🦵",

        title: "Wednesday",

        subtitle:
            "Shoulders + Legs",

        groups: [

            {

                name: "Shoulders",

                exercises: [

                    [
                        "Shoulder Press",
                        "3 × 10"
                    ],

                    [
                        "Lateral Raise",
                        "3 × 12"
                    ],

                    [
                        "Front Raise",
                        "3 × 12"
                    ]

                ]
            },

            {

                name: "Legs",

                exercises: [

                    [
                        "Squats",
                        "3 × 12"
                    ],

                    [
                        "Lunges",
                        "3 × 10 each leg"
                    ],

                    [
                        "Calf Raises",
                        "3 × 15"
                    ]

                ]
            }

        ]
    },


    Thursday: {

        day: "DAY 4",

        icon: "🔥",

        title: "Thursday",

        subtitle:
            "Chest + Triceps + Abs",

        groups: [

            {

                name: "Chest",

                exercises: [

                    [
                        "Push Ups",
                        "3 × 12"
                    ],

                    [
                        "Chest Press",
                        "3 × 10"
                    ],

                    [
                        "Chest Fly",
                        "3 × 12"
                    ]

                ]
            },

            {

                name: "Triceps",

                exercises: [

                    [
                        "Triceps Extension",
                        "3 × 12"
                    ],

                    [
                        "Close-Grip Push Ups",
                        "3 × 10"
                    ]

                ]
            },

            {

                name: "Abs",

                exercises: [

                    [
                        "Plank",
                        "3 comfortable rounds"
                    ],

                    [
                        "Crunches",
                        "3 × 15"
                    ],

                    [
                        "Dead Bug",
                        "3 × 10 each side"
                    ]

                ]
            }

        ]
    },


    Friday: {

        day: "DAY 5",

        icon: "💪",

        title: "Friday",

        subtitle:
            "Back + Biceps + Abs",

        groups: [

            {

                name: "Back",

                exercises: [

                    [
                        "Lat Pulldown",
                        "3 × 10"
                    ],

                    [
                        "Seated Row",
                        "3 × 10"
                    ],

                    [
                        "Back Extension",
                        "3 × 12"
                    ]

                ]
            },

            {

                name: "Biceps",

                exercises: [

                    [
                        "Biceps Curl",
                        "3 × 12"
                    ],

                    [
                        "Hammer Curl",
                        "3 × 12"
                    ]

                ]
            },

            {

                name: "Abs",

                exercises: [

                    [
                        "Plank",
                        "3 comfortable rounds"
                    ],

                    [
                        "Crunches",
                        "3 × 15"
                    ]

                ]
            }

        ]
    },


    Saturday: {

        day: "DAY 6",

        icon: "🦵",

        title: "Saturday",

        subtitle:
            "Legs + Forearms",

        groups: [

            {

                name: "Legs",

                exercises: [

                    [
                        "Squats",
                        "3 × 12"
                    ],

                    [
                        "Lunges",
                        "3 × 10 each leg"
                    ],

                    [
                        "Calf Raises",
                        "3 × 15"
                    ]

                ]
            },

            {

                name: "Forearms",

                exercises: [

                    [
                        "Wrist Curls",
                        "3 × 15"
                    ],

                    [
                        "Reverse Wrist Curls",
                        "3 × 15"
                    ],

                    [
                        "Farmer Carry",
                        "3 comfortable rounds"
                    ]

                ]
            }

        ]
    },


    Sunday: {

        day: "DAY 7",

        icon: "😴",

        title: "Sunday",

        subtitle:
            "Rest & Recovery",

        rest: true
    }

};



// =========================================
// OPEN WORKOUT POPUP
// =========================================

function openWorkout(day) {

    const workout =
        workoutPlans[day];


    if (!workout) {

        return;
    }


    const modal =
        document.getElementById(
            "workout-modal"
        );


    const modalDay =
        document.getElementById(
            "modal-day"
        );


    const modalIcon =
        document.getElementById(
            "modal-icon"
        );


    const modalTitle =
        document.getElementById(
            "modal-title"
        );


    const modalSubtitle =
        document.getElementById(
            "modal-subtitle"
        );


    const content =
        document.getElementById(
            "modal-workout-content"
        );


    if (
        !modal ||
        !modalDay ||
        !modalIcon ||
        !modalTitle ||
        !modalSubtitle ||
        !content
    ) {

        return;
    }


    modalDay.textContent =
        workout.day;


    modalIcon.textContent =
        workout.icon;


    modalTitle.textContent =
        workout.title;


    modalSubtitle.textContent =
        workout.subtitle;


    content.innerHTML = "";


    if (workout.rest) {

        content.innerHTML = `

            <div class="modal-rest-box">

                <h3>
                    Recovery Day 🌿
                </h3>

                <p>
                    Take time to rest, stay hydrated,
                    eat balanced meals and allow your
                    body to recover before your next workout.
                </p>

            </div>

        `;

    } else {

        workout.groups.forEach(
            function (group) {

                const groupBox =
                    document.createElement(
                        "div"
                    );


                groupBox.className =
                    "modal-muscle-group";


                let exercisesHTML =
                    "";


                group.exercises.forEach(
                    function (exercise) {

                        exercisesHTML += `

                            <div class="modal-exercise">

                                <span class="modal-exercise-name">
                                    ${exercise[0]}
                                </span>

                                <span class="modal-exercise-info">
                                    ${exercise[1]}
                                </span>

                            </div>

                        `;

                    }
                );


                groupBox.innerHTML = `

                    <h3>
                        ${group.name}
                    </h3>

                    ${exercisesHTML}

                `;


                content.appendChild(
                    groupBox
                );

            }
        );

    }


    modal.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";
}



// =========================================
// CLOSE WORKOUT POPUP
// =========================================

function closeWorkout() {

    const modal =
        document.getElementById(
            "workout-modal"
        );


    if (!modal) {

        return;
    }


    modal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";
}



function closeWorkoutOutside(event) {

    if (
        event.target.id ===
        "workout-modal"
    ) {

        closeWorkout();
    }
}



// =========================================
// EXERCISE FILTER
// =========================================

function filterExercises(
    category,
    clickedButton
) {

    const cards =
        document.querySelectorAll(
            ".exercise-card"
        );


    const buttons =
        document.querySelectorAll(
            ".exercise-tabs button"
        );


    const selectedCategory =
        category.toLowerCase();


    cards.forEach(
        function (card) {

            const muscle =
                card
                .getAttribute(
                    "data-muscle"
                )
                ?.toLowerCase();


            if (
                selectedCategory === "all" ||
                muscle === selectedCategory
            ) {

                card.style.display =
                    "block";

            } else {

                card.style.display =
                    "none";
            }

        }
    );


    buttons.forEach(
        function (button) {

            button.classList.remove(
                "active"
            );

        }
    );


    if (clickedButton) {

        clickedButton.classList.add(
            "active"
        );
    }
}



// =========================================
// EXERCISE DATA
// =========================================

const exerciseData = {


    pushups: {

        title:
            "Push Ups",

        category:
            "CHEST",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🏋️",

        description:
            "A bodyweight exercise that trains the chest, shoulders and triceps.",

        steps: [

            "Start in a stable plank position.",

            "Keep your body aligned and controlled.",

            "Lower yourself comfortably.",

            "Press back up smoothly."

        ],

        video:
            "https://www.youtube.com/results?search_query=push+ups+proper+form"
    },


    chestpress: {

        title:
            "Chest Press",

        category:
            "CHEST",

        level:
            "Beginner",

        reps:
            "3 × 10",

        icon:
            "🏋️",

        description:
            "A controlled pressing exercise for the chest and supporting upper-body muscles.",

        steps: [

            "Set yourself in a stable position.",

            "Keep your movement controlled.",

            "Press forward smoothly.",

            "Return slowly to the starting position."

        ],

        video:
            "https://www.youtube.com/results?search_query=chest+press+proper+form"
    },


    chestfly: {

        title:
            "Chest Fly",

        category:
            "CHEST",

        level:
            "Intermediate",

        reps:
            "3 × 12",

        icon:
            "🏋️",

        description:
            "A chest exercise using a controlled opening and closing movement.",

        steps: [

            "Begin in a stable position.",

            "Keep a slight bend in your elbows.",

            "Bring your arms together slowly.",

            "Return with control."

        ],

        video:
            "https://www.youtube.com/results?search_query=chest+fly+proper+form"
    },


    latpulldown: {

        title:
            "Lat Pulldown",

        category:
            "BACK",

        level:
            "Beginner",

        reps:
            "3 × 10",

        icon:
            "🔙",

        description:
            "A pulling exercise that trains the upper and middle back.",

        steps: [

            "Sit in a stable position.",

            "Grip the bar comfortably.",

            "Pull the bar down under control.",

            "Return slowly to the starting position."

        ],

        video:
            "https://www.youtube.com/results?search_query=lat+pulldown+proper+form"
    },


    seatedrow: {

        title:
            "Seated Row",

        category:
            "BACK",

        level:
            "Beginner",

        reps:
            "3 × 10",

        icon:
            "🔙",

        description:
            "A rowing exercise that works the muscles of the back.",

        steps: [

            "Sit upright in a stable position.",

            "Hold the handle comfortably.",

            "Pull toward your torso with control.",

            "Return slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=seated+row+proper+form"
    },


    backextension: {

        title:
            "Back Extension",

        category:
            "BACK",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🔙",

        description:
            "A controlled exercise for muscles around the lower back.",

        steps: [

            "Set yourself securely on the equipment.",

            "Keep your movement controlled.",

            "Move through a comfortable range.",

            "Return slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=back+extension+proper+form"
    },


    bicepscurl: {

        title:
            "Biceps Curl",

        category:
            "BICEPS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "💪",

        description:
            "A classic controlled exercise for training the biceps.",

        steps: [

            "Stand or sit in a stable position.",

            "Keep your elbows controlled.",

            "Curl the weight upward smoothly.",

            "Lower it slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=biceps+curl+proper+form"
    },


    hammercurl: {

        title:
            "Hammer Curl",

        category:
            "BICEPS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "💪",

        description:
            "A curl variation that trains the biceps and supporting arm muscles.",

        steps: [

            "Hold the weights with palms facing inward.",

            "Keep your elbows close to your sides.",

            "Curl upward smoothly.",

            "Lower under control."

        ],

        video:
            "https://www.youtube.com/results?search_query=hammer+curl+proper+form"
    },


    concentrationcurl: {

        title:
            "Concentration Curl",

        category:
            "BICEPS",

        level:
            "Intermediate",

        reps:
            "3 × 10",

        icon:
            "💪",

        description:
            "A focused curling exercise using controlled movement.",

        steps: [

            "Sit in a stable position.",

            "Support your working arm comfortably.",

            "Curl the weight upward slowly.",

            "Lower with control."

        ],

        video:
            "https://www.youtube.com/results?search_query=concentration+curl+proper+form"
    },


    tricepsextension: {

        title:
            "Triceps Extension",

        category:
            "TRICEPS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🔥",

        description:
            "An extension movement that focuses on the triceps.",

        steps: [

            "Set yourself in a stable position.",

            "Keep your upper arms controlled.",

            "Extend smoothly.",

            "Return slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=triceps+extension+proper+form"
    },


    closegrippushups: {

        title:
            "Close-Grip Push Ups",

        category:
            "TRICEPS",

        level:
            "Intermediate",

        reps:
            "3 × 10",

        icon:
            "🔥",

        description:
            "A push-up variation that places more emphasis on the triceps.",

        steps: [

            "Begin in a stable push-up position.",

            "Place your hands closer than a standard push-up.",

            "Lower yourself under control.",

            "Press back up smoothly."

        ],

        video:
            "https://www.youtube.com/results?search_query=close+grip+push+ups+proper+form"
    },


    tricepskickback: {

        title:
            "Triceps Kickback",

        category:
            "TRICEPS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🔥",

        description:
            "A controlled isolation movement for the triceps.",

        steps: [

            "Set yourself in a stable position.",

            "Keep your upper arm controlled.",

            "Extend your forearm backward.",

            "Return slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=triceps+kickback+proper+form"
    },


    shoulderpress: {

        title:
            "Shoulder Press",

        category:
            "SHOULDERS",

        level:
            "Beginner",

        reps:
            "3 × 10",

        icon:
            "🏋️",

        description:
            "An overhead pressing movement that trains the shoulders.",

        steps: [

            "Sit or stand in a stable position.",

            "Start with the weights around shoulder level.",

            "Press upward smoothly.",

            "Lower back under control."

        ],

        video:
            "https://www.youtube.com/results?search_query=shoulder+press+proper+form"
    },


    lateralraise: {

        title:
            "Lateral Raise",

        category:
            "SHOULDERS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🏋️",

        description:
            "A controlled raising movement for the side shoulders.",

        steps: [

            "Stand in a stable position.",

            "Keep a comfortable bend in your elbows.",

            "Raise your arms out to the sides.",

            "Lower slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=lateral+raise+proper+form"
    },


    frontraise: {

        title:
            "Front Raise",

        category:
            "SHOULDERS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🏋️",

        description:
            "A controlled raising movement focused on the front shoulders.",

        steps: [

            "Stand in a stable position.",

            "Keep your arms controlled.",

            "Raise forward smoothly.",

            "Lower slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=front+raise+proper+form"
    },


    squats: {

        title:
            "Squats",

        category:
            "LEGS",

        level:
            "Beginner",

        reps:
            "3 × 12",

        icon:
            "🦵",

        description:
            "A lower-body movement used to train the legs.",

        steps: [

            "Stand in a comfortable stable stance.",

            "Keep your movement controlled.",

            "Lower through a comfortable range.",

            "Return to standing smoothly."

        ],

        video:
            "https://www.youtube.com/results?search_query=squats+proper+form"
    },


    lunges: {

        title:
            "Lunges",

        category:
            "LEGS",

        level:
            "Beginner",

        reps:
            "3 × 10 each leg",

        icon:
            "🦵",

        description:
            "A lower-body movement that also challenges stability and control.",

        steps: [

            "Stand upright in a stable position.",

            "Step forward comfortably.",

            "Lower under control.",

            "Return to the starting position and switch sides."

        ],

        video:
            "https://www.youtube.com/results?search_query=lunges+proper+form"
    },


    calfraises: {

        title:
            "Calf Raises",

        category:
            "LEGS",

        level:
            "Beginner",

        reps:
            "3 × 15",

        icon:
            "🦵",

        description:
            "A controlled exercise focused on the calf muscles.",

        steps: [

            "Stand in a stable position.",

            "Raise your heels slowly.",

            "Pause briefly in a comfortable position.",

            "Lower with control."

        ],

        video:
            "https://www.youtube.com/results?search_query=calf+raises+proper+form"
    },


    wristcurls: {

        title:
            "Wrist Curls",

        category:
            "FOREARMS",

        level:
            "Beginner",

        reps:
            "3 × 15",

        icon:
            "🤝",

        description:
            "A controlled movement for strengthening the forearms.",

        steps: [

            "Support your forearms comfortably.",

            "Hold a comfortable resistance.",

            "Curl your wrists slowly.",

            "Return with control."

        ],

        video:
            "https://www.youtube.com/results?search_query=wrist+curls+proper+form"
    },


    reversewristcurls: {

        title:
            "Reverse Wrist Curls",

        category:
            "FOREARMS",

        level:
            "Beginner",

        reps:
            "3 × 15",

        icon:
            "🤝",

        description:
            "A reverse wrist movement that trains another part of the forearms.",

        steps: [

            "Support your forearms comfortably.",

            "Hold the resistance with control.",

            "Raise your wrists slowly.",

            "Lower smoothly."

        ],

        video:
            "https://www.youtube.com/results?search_query=reverse+wrist+curls+proper+form"
    },


    farmercarry: {

        title:
            "Farmer Carry",

        category:
            "FOREARMS",

        level:
            "Beginner",

        reps:
            "3 comfortable rounds",

        icon:
            "🤝",

        description:
            "A carrying exercise that challenges grip and forearm endurance.",

        steps: [

            "Stand upright with comfortable resistance.",

            "Keep a stable posture.",

            "Walk at a controlled pace.",

            "Stop if your grip or form becomes uncomfortable."

        ],

        video:
            "https://www.youtube.com/results?search_query=farmer+carry+proper+form"
    },


    plank: {

        title:
            "Plank",

        category:
            "ABS",

        level:
            "Beginner",

        reps:
            "3 comfortable rounds",

        icon:
            "🔥",

        description:
            "A core stability exercise using a controlled static position.",

        steps: [

            "Set yourself in a stable supported position.",

            "Keep your body aligned.",

            "Maintain steady breathing.",

            "Stop when you can no longer maintain comfortable form."

        ],

        video:
            "https://www.youtube.com/results?search_query=plank+proper+form"
    },


    crunches: {

        title:
            "Crunches",

        category:
            "ABS",

        level:
            "Beginner",

        reps:
            "3 × 15",

        icon:
            "🔥",

        description:
            "A basic controlled movement for the abdominal muscles.",

        steps: [

            "Lie in a comfortable position.",

            "Keep the movement small and controlled.",

            "Lift your upper body slightly.",

            "Return slowly."

        ],

        video:
            "https://www.youtube.com/results?search_query=crunches+proper+form"
    },


    deadbug: {

        title:
            "Dead Bug",

        category:
            "ABS",

        level:
            "Beginner",

        reps:
            "3 × 10 each side",

        icon:
            "🔥",

        description:
            "A controlled core exercise that develops stability and coordination.",

        steps: [

            "Lie comfortably on your back.",

            "Set your arms and legs in the starting position.",

            "Move opposite arm and leg slowly.",

            "Return and repeat on the other side."

        ],

        video:
            "https://www.youtube.com/results?search_query=dead+bug+exercise+proper+form"
    }

};



// =========================================
// OPEN EXERCISE POPUP
// =========================================

function openExercise(
    exerciseName
) {

    const exercise =
        exerciseData[
            exerciseName
        ];


    if (!exercise) {

        console.log(
            "Exercise data not found:",
            exerciseName
        );

        return;
    }


    const modal =
        document.getElementById(
            "exerciseModal"
        );


    if (!modal) {

        return;
    }


    document
        .getElementById(
            "exerciseModalTitle"
        )
        .textContent =
        exercise.title;


    document
        .getElementById(
            "exerciseModalCategory"
        )
        .textContent =
        exercise.category;


    document
        .getElementById(
            "exerciseModalDescription"
        )
        .textContent =
        exercise.description;


    document
        .getElementById(
            "exerciseModalLevel"
        )
        .textContent =
        exercise.level;


    document
        .getElementById(
            "exerciseModalReps"
        )
        .textContent =
        exercise.reps;


    const icon =
        document.querySelector(
            ".exercise-modal-icon"
        );


    if (icon) {

        icon.textContent =
            exercise.icon;
    }


    const videoButton =
        document.getElementById(
            "exerciseVideo"
        );


    videoButton.href =
        exercise.video;


    const stepsBox =
        document.getElementById(
            "exerciseSteps"
        );


    stepsBox.innerHTML =
        "";


    exercise.steps.forEach(
        function (
            step,
            index
        ) {

            stepsBox.innerHTML += `

                <div class="exercise-step">

                    <span class="exercise-step-number">
                        ${index + 1}
                    </span>

                    <span>
                        ${step}
                    </span>

                </div>

            `;

        }
    );


    modal.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";
}



// =========================================
// CLOSE EXERCISE POPUP
// =========================================

function closeExercise() {

    const modal =
        document.getElementById(
            "exerciseModal"
        );


    if (!modal) {

        return;
    }


    modal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";
}



function closeExerciseOutside(
    event
) {

    if (
        event.target.id ===
        "exerciseModal"
    ) {

        closeExercise();
    }
}



// =========================================
// WORKOUT TRACKER
// =========================================

function updateProgress() {

    const checkboxes =
        document.querySelectorAll(
            '.tracker input[type="checkbox"]'
        );


    let completed =
        0;


    checkboxes.forEach(
        function (checkbox) {

            if (
                checkbox.checked
            ) {

                completed++;
            }

        }
    );


    const total =
        checkboxes.length;


    const percentage =
        total > 0

            ? (
                completed /
                total
            ) * 100

            : 0;


    document
        .getElementById(
            "progress-text"
        )
        .innerText =

        "Completed: " +
        completed +
        " / " +
        total;


    document
        .getElementById(
            "progress-fill"
        )
        .style.width =

        percentage +
        "%";


    document
        .getElementById(
            "progressPercent"
        )
        .textContent =

        Math.round(
            percentage
        ) +
        "%";
}



// =========================================
// DIET PLANNER
// =========================================

function generateDiet() {

    const age =
        Number(
            document
            .getElementById(
                "diet-age"
            )
            .value
        );


    const height =
        Number(
            document
            .getElementById(
                "diet-height"
            )
            .value
        );


    const weight =
        Number(
            document
            .getElementById(
                "diet-weight"
            )
            .value
        );


    const activity =
        document
        .getElementById(
            "activity-level"
        )
        .value;


    const preference =
        document
        .getElementById(
            "food-preference"
        )
        .value;


    const result =
        document
        .getElementById(
            "diet-result"
        );


    if (
        !age ||
        !height ||
        !weight ||
        !activity ||
        !preference
    ) {

        result.innerHTML = `

            <div class="diet-header">

                <p>
                    Please fill all the details first.
                </p>

            </div>

        `;

        return;
    }


    let proteinFood =
        "";


    if (
        preference ===
        "vegetarian"
    ) {

        proteinFood =
            "Dal, beans, paneer, tofu, curd or milk";

    } else if (
        preference ===
        "egg"
    ) {

        proteinFood =
            "Dal, beans, paneer, tofu, eggs, curd or milk";

    } else {

        proteinFood =
            "Dal, eggs, chicken, fish, curd or other protein-rich foods";
    }


    let activityTip =
        "";


    if (
        activity ===
        "low"
    ) {

        activityTip =
            "Include regular movement, balanced meals, fruits, vegetables and water.";

    } else if (
        activity ===
        "moderate"
    ) {

        activityTip =
            "Include balanced meals and a nutritious snack around active periods.";

    } else {

        activityTip =
            "Include regular balanced meals and nutritious snacks to support your activity.";
    }


    result.innerHTML = `

        <div class="diet-header">

            <h3>
                🥗 Your Daily Meal Guide
            </h3>

            <p>
                Balanced meal suggestions based on
                your selected preferences.
            </p>

        </div>



        <div class="meal-card">

            <div
                class="meal-title"
                onclick="toggleMeal(this)"
            >

                <span>
                    🥣 Breakfast
                </span>

                <span class="meal-arrow">
                    ▼
                </span>

            </div>

            <div class="meal-details">

                <div class="meal-time">
                    🌅 Around 8:00 AM
                </div>

                <ul>

                    <li>
                        Oats or whole-grain breakfast
                    </li>

                    <li>
                        One fruit
                    </li>

                    <li>
                        ${proteinFood}
                    </li>

                    <li>
                        Water or milk
                    </li>

                </ul>

            </div>

        </div>



        <div class="meal-card">

            <div
                class="meal-title"
                onclick="toggleMeal(this)"
            >

                <span>
                    🍎 Morning Snack
                </span>

                <span class="meal-arrow">
                    ▼
                </span>

            </div>

            <div class="meal-details">

                <div class="meal-time">
                    ☀️ Around 11:00 AM
                </div>

                <ul>

                    <li>
                        Fresh fruit
                    </li>

                    <li>
                        Curd or another nutritious option
                    </li>

                    <li>
                        Water
                    </li>

                </ul>

            </div>

        </div>



        <div class="meal-card">

            <div
                class="meal-title"
                onclick="toggleMeal(this)"
            >

                <span>
                    🍛 Lunch
                </span>

                <span class="meal-arrow">
                    ▼
                </span>

            </div>

            <div class="meal-details">

                <div class="meal-time">
                    🌞 Around 1:30 PM
                </div>

                <ul>

                    <li>
                        Roti or rice
                    </li>

                    <li>
                        Dal / beans / another protein-rich food
                    </li>

                    <li>
                        Vegetables
                    </li>

                    <li>
                        Curd or similar nutritious option
                    </li>

                </ul>

            </div>

        </div>



        <div class="meal-card">

            <div
                class="meal-title"
                onclick="toggleMeal(this)"
            >

                <span>
                    🥜 Evening Snack
                </span>

                <span class="meal-arrow">
                    ▼
                </span>

            </div>

            <div class="meal-details">

                <div class="meal-time">
                    🌇 Around 4:30–5:00 PM
                </div>

                <ul>

                    <li>
                        Fruit or homemade snack
                    </li>

                    <li>
                        Nuts or seeds if suitable
                    </li>

                    <li>
                        Water or milk
                    </li>

                </ul>

            </div>

        </div>



        <div class="meal-card">

            <div
                class="meal-title"
                onclick="toggleMeal(this)"
            >

                <span>
                    🌙 Dinner
                </span>

                <span class="meal-arrow">
                    ▼
                </span>

            </div>

            <div class="meal-details">

                <div class="meal-time">
                    🌙 Around 7:30–8:30 PM
                </div>

                <ul>

                    <li>
                        Roti or rice
                    </li>

                    <li>
                        ${proteinFood}
                    </li>

                    <li>
                        Vegetables or salad
                    </li>

                    <li>
                        Water
                    </li>

                </ul>

            </div>

        </div>



        <div class="meal-card">

            <div
                class="meal-title"
                onclick="toggleMeal(this)"
            >

                <span>
                    💧 Daily Guidance
                </span>

                <span class="meal-arrow">
                    ▼
                </span>

            </div>

            <div class="meal-details">

                <ul>

                    <li>
                        Drink water regularly throughout the day.
                    </li>

                    <li>
                        Try to include different fruits and vegetables.
                    </li>

                    <li>
                        ${activityTip}
                    </li>

                    <li>
                        Eat regular balanced meals rather than skipping meals.
                    </li>

                </ul>

            </div>

        </div>

    `;
}



// =========================================
// MEAL ACCORDION
// =========================================

function toggleMeal(title) {

    const card =
        title.closest(
            ".meal-card"
        );


    const details =
        card.querySelector(
            ".meal-details"
        );


    card.classList.toggle(
        "open"
    );


    details.classList.toggle(
        "open"
    );
}



// =========================================
// FAQ
// =========================================

function toggleFAQ(button) {

    const item =
        button.closest(
            ".faq-item"
        );


    item.classList.toggle(
        "active"
    );
}



// =========================================
// CONTACT FORM
// =========================================

function submitForm(event) {

    event.preventDefault();


    const name =
        document.querySelector(
            '.contact input[type="text"]'
        )
        .value
        .trim();


    const email =
        document.querySelector(
            '.contact input[type="email"]'
        )
        .value
        .trim();


    const message =
        document.querySelector(
            ".contact textarea"
        )
        .value
        .trim();


    if (
        name === "" ||
        email === "" ||
        message === ""
    ) {

        alert(
            "Please fill all fields."
        );

        return;
    }


    alert(
        "Thank you, " +
        name +
        "! Your message has been submitted."
    );


    event.target.reset();
}



// =========================================
// MOBILE MENU
// =========================================

function toggleMenu() {

    const navMenu =
        document.getElementById(
            "nav-menu"
        );


    navMenu.classList.toggle(
        "active"
    );
}



document
    .querySelectorAll(
        "#nav-menu a"
    )
    .forEach(
        function (link) {

            link.addEventListener(
                "click",
                function () {

                    const navMenu =
                        document.getElementById(
                            "nav-menu"
                        );


                    navMenu.classList.remove(
                        "active"
                    );

                }
            );

        }
    );



// =========================================
// BACK TO TOP
// =========================================

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior:
            "smooth"

    });
}



// =========================================
// LOGIN / SIGNUP UI
// =========================================

function showAuthForm(
    type,
    clickedButton
) {

    const loginForm =
        document.getElementById(
            "login-form"
        );


    const signupForm =
        document.getElementById(
            "signup-form"
        );


    const tabs =
        document.querySelectorAll(
            ".auth-tab"
        );


    tabs.forEach(
        function (tab) {

            tab.classList.remove(
                "active"
            );

        }
    );


    if (clickedButton) {

        clickedButton.classList.add(
            "active"
        );
    }


    if (
        type ===
        "login"
    ) {

        loginForm.classList.add(
            "active"
        );


        signupForm.classList.remove(
            "active"
        );

    } else {

        signupForm.classList.add(
            "active"
        );


        loginForm.classList.remove(
            "active"
        );
    }
}



// =========================================
// ESC KEY - CLOSE POPUPS
// =========================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !==
            "Escape"
        ) {

            return;
        }


        const workoutModal =
            document.getElementById(
                "workout-modal"
            );


        const exerciseModal =
            document.getElementById(
                "exerciseModal"
            );


        if (
            workoutModal &&
            workoutModal.classList.contains(
                "active"
            )
        ) {

            closeWorkout();
        }


        if (
            exerciseModal &&
            exerciseModal.classList.contains(
                "active"
            )
        ) {

            closeExercise();
        }

    }
);



// =========================================
// INITIAL PAGE SETUP
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        // Keep Exercise Library empty
        // until the user selects a category.

        document
            .querySelectorAll(
                ".exercise-card"
            )
            .forEach(
                function (card) {

                    card.style.display =
                        "none";

                }
            );


        document
            .querySelectorAll(
                ".exercise-tabs button"
            )
            .forEach(
                function (button) {

                    button.classList.remove(
                        "active"
                    );

                }
            );

    }
);