/* =========================================================
   CUSTOMER CHURN INTELLIGENCE
   Frontend Prediction Logic
   ========================================================= */


/* =========================================================
   API CONFIGURATION
   ========================================================= */

const API_URL = "http://127.0.0.1:8000/predict";


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const form =
    document.getElementById("predictionForm");

const predictButton =
    document.getElementById("predictButton");

const loading =
    document.getElementById("loading");

const resultCard =
    document.getElementById("resultCard");

const errorMessage =
    document.getElementById("errorMessage");


/* Result elements */

const predictionElement =
    document.getElementById("prediction");

const probabilityElement =
    document.getElementById("probability");

const probabilityTextElement =
    document.getElementById("probabilityText");

const riskElement =
    document.getElementById("riskLevel");

const probabilityRing =
    document.getElementById("probabilityRing");


/* =========================================================
   FORM SUBMISSION
   ========================================================= */

form.addEventListener(
    "submit",
    async function (event) {

        /*
         * Prevent the browser from
         * refreshing the page.
         */

        event.preventDefault();


        /* ---------------------------------------------
           RESET PREVIOUS RESULTS
           --------------------------------------------- */

        resultCard.classList.add("hidden");

        errorMessage.classList.add("hidden");


        /* ---------------------------------------------
           SHOW LOADING STATE
           --------------------------------------------- */

        loading.classList.remove("hidden");

        predictButton.disabled = true;

        predictButton.querySelector(
            ".button-text"
        ).textContent = "Analyzing...";


        /* ---------------------------------------------
           COLLECT CUSTOMER DATA
           --------------------------------------------- */

        const customerData = {

            gender:
                document
                    .getElementById("gender")
                    .value,


            SeniorCitizen:
                Number(
                    document
                        .getElementById("seniorCitizen")
                        .value
                ),


            Partner:
                document
                    .getElementById("partner")
                    .value,


            Dependents:
                document
                    .getElementById("dependents")
                    .value,


            tenure:
                Number(
                    document
                        .getElementById("tenure")
                        .value
                ),


            PhoneService:
                document
                    .getElementById("phoneService")
                    .value,


            MultipleLines:
                document
                    .getElementById("multipleLines")
                    .value,


            InternetService:
                document
                    .getElementById("internetService")
                    .value,


            OnlineSecurity:
                document
                    .getElementById("onlineSecurity")
                    .value,


            OnlineBackup:
                document
                    .getElementById("onlineBackup")
                    .value,


            DeviceProtection:
                document
                    .getElementById("deviceProtection")
                    .value,


            TechSupport:
                document
                    .getElementById("techSupport")
                    .value,


            StreamingTV:
                document
                    .getElementById("streamingTV")
                    .value,


            StreamingMovies:
                document
                    .getElementById("streamingMovies")
                    .value,


            Contract:
                document
                    .getElementById("contract")
                    .value,


            PaperlessBilling:
                document
                    .getElementById("paperlessBilling")
                    .value,


            PaymentMethod:
                document
                    .getElementById("paymentMethod")
                    .value,


            MonthlyCharges:
                Number(
                    document
                        .getElementById("monthlyCharges")
                        .value
                ),


            TotalCharges:
                Number(
                    document
                        .getElementById("totalCharges")
                        .value
                )

        };


        /* =================================================
           SEND REQUEST TO FASTAPI
           ================================================= */

        try {

            const response =
                await fetch(
                    API_URL,
                    {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body:
                            JSON.stringify(
                                customerData
                            )

                    }
                );


            /* ---------------------------------------------
               HANDLE API ERRORS
               --------------------------------------------- */

            if (!response.ok) {

                let errorText =
                    "Prediction request failed.";

                try {

                    const errorData =
                        await response.json();

                    if (errorData.detail) {

                        errorText =
                            errorData.detail;

                    }

                } catch (jsonError) {

                    /*
                     * If the server response
                     * isn't valid JSON, keep
                     * the default message.
                     */

                    console.error(
                        "Error reading API response:",
                        jsonError
                    );

                }

                throw new Error(
                    errorText
                );

            }


            /* =================================================
               READ API RESPONSE
               ================================================= */

            const result =
                await response.json();


            /*
             * Convert probability from
             * decimal to percentage.
             *
             * Example:
             *
             * 0.6185
             *
             * becomes:
             *
             * 61.85%
             */

            const probabilityPercent =
                result.churn_probability * 100;


            const formattedProbability =
                `${probabilityPercent.toFixed(2)}%`;


            /* =================================================
               UPDATE RESULT UI
               ================================================= */

            predictionElement.textContent =
                result.prediction;


            probabilityElement.textContent =
                formattedProbability;


            probabilityTextElement.textContent =
                formattedProbability;


            riskElement.textContent =
                result.risk_level;


            /* =================================================
               UPDATE PROBABILITY RING
               ================================================= */

            probabilityRing.style.setProperty(
                "--progress",
                `${probabilityPercent}%`
            );


            /* =================================================
               DYNAMIC RESULT COLORS
               ================================================= */

            updateResultColors(
                result.prediction,
                result.risk_level
            );


            /* =================================================
               SHOW RESULT
               ================================================= */

            resultCard.classList.remove(
                "hidden"
            );


            /*
             * Smoothly scroll toward
             * the prediction result.
             */

            setTimeout(
                function () {

                    resultCard.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

                },
                100
            );

        }


        /* =================================================
           ERROR HANDLING
           ================================================= */

        catch (error) {

            console.error(
                "Prediction error:",
                error
            );


            errorMessage.textContent =
                `Unable to generate prediction: ${error.message}`;


            errorMessage.classList.remove(
                "hidden"
            );

        }


        /* =================================================
           RESTORE BUTTON / LOADING STATE
           ================================================= */

        finally {

            loading.classList.add(
                "hidden"
            );


            predictButton.disabled =
                false;


            predictButton.querySelector(
                ".button-text"
            ).textContent =
                "Predict Customer Churn";

        }

    }
);


/* =========================================================
   RESULT COLOR FUNCTION
   ========================================================= */

function updateResultColors(
    prediction,
    riskLevel
) {

    /* ---------------------------------------------
       Prediction color
       --------------------------------------------- */

    if (
        prediction.toLowerCase()
        === "churn"
    ) {

        predictionElement.style.color =
            "#dc2626";

    } else {

        predictionElement.style.color =
            "#059669";

    }


    /* ---------------------------------------------
       Risk color
       --------------------------------------------- */

    const normalizedRisk =
        riskLevel.toLowerCase();


    if (
        normalizedRisk.includes("high")
    ) {

        riskElement.style.color =
            "#dc2626";

    }

    else if (
        normalizedRisk.includes("medium")
    ) {

        riskElement.style.color =
            "#d97706";

    }

    else {

        riskElement.style.color =
            "#059669";

    }

}

/* ================================
   NEW PREDICTION BUTTON
================================ */

const newPredictionBtn = document.getElementById("newPredictionBtn");

if (newPredictionBtn) {
    newPredictionBtn.addEventListener("click", function (event) {

        // Prevent form submission
        event.preventDefault();

        // Reset the customer form
        const form = document.querySelector("form");

        if (form) {
            form.reset();
        }

        // Hide the prediction result
        const resultCard = document.getElementById("resultCard");

        if (resultCard) {
            resultCard.classList.add("hidden");
        }

        // Reset displayed prediction values
        const predictionElement = document.getElementById("prediction");
        const probabilityElement = document.getElementById("probability");
        const probabilityTextElement = document.getElementById("probabilityText");
        const riskElement = document.getElementById("riskLevel");

        if (predictionElement) {
            predictionElement.textContent = "";
        }

        if (probabilityElement) {
            probabilityElement.textContent = "0%";
        }

        if (probabilityTextElement) {
            probabilityTextElement.textContent = "";
        }

        if (riskElement) {
            riskElement.textContent = "";
        }

        // Reset probability ring
        const probabilityRing = document.getElementById("probabilityRing");

        if (probabilityRing) {
            probabilityRing.style.setProperty("--probability", "0%");
        }

        // Remove error message if present
        const errorMessage = document.querySelector(".error-message");

        if (errorMessage) {
            errorMessage.remove();
        }

        // Scroll back to customer information
        const customerSection = document.querySelector(".customer-card");

        if (customerSection) {
            customerSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    });
}