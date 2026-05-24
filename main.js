let speakBtn = document.querySelector("#speakBtn");
let outText = document.querySelector("#output");
let camerafeed = document.querySelector("#camerafeed");
let canvas = document.querySelector("#image");


navigator.mediaDevices
    .getUserMedia({
        video: true,
        audio: false,
    })
    .then((stream) => {
        console.log(stream);
        camerafeed.srcObject = stream;
    });

// For online webspeech(Audios are usually sent to a server for processing)

speakBtn.addEventListener("click", () => {
    speakBtn.textContent = `Listening...`
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const SpeechRecognitionEvent = window.SpeechRecognitionEvent || window.webkitSpeechRecognitionEvent;

    if (!SpeechRecognition) {
        outText.textContent = "Error: Browser does not support!";
    } else {

        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.start();

        recognition.onresult = (event) => {
            const words = event.results[0][0].transcript.toLowerCase();

            outText.textContent = `You said: ${words}`;
            // console.log(words)

            if (words.includes("cheese")) {
                let ctx = canvas.getContext("2d");

                canvas.width = camerafeed.videoWidth;
                canvas.height = camerafeed.videoHeight;

                ctx.drawImage(camerafeed, 0, 0);
            }

            console.log(`Confidence: ${event.results[0][0].confidence}`);
        };

        recognition.onspeechend = () => {
            recognition.stop();
            speakBtn.textContent = `Click to speak`
        };

        recognition.onnomatch = (event) => {
            outText.textContent = "I didn't recognize that word!.";
        };

        recognition.onerror = (event) => {
            outText.textContent = `Error occurred in recognition: ${event.error}`;
        };
    }

})


// for on-device speech(locally)

// speakBtn.addEventListener("click", () => {
//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     const SpeechRecognitionEvent = window.SpeechRecognitionEvent || window.webkitSpeechRecognitionEvent;

//     if (!SpeechRecognition) {
//         outText.textContent = "Error: Browser does not support!";
//     } else {

//         const recognition = new SpeechRecognition();
//         recognition.continuous = false;
//         recognition.lang = "en-US";
//         recognition.interimResults = false;
//         recognition.maxAlternatives = 1;
//         recognition.processLocally = true;

//         SpeechRecognition.available({ langs: ["en-US"], processLocally: true }).then(
//             (result) => {
//                 if (result === "unavailable") {
//                     outText.textContent = `en-US not available to download at this time. Sorry!`;
//                 } else if (result === "available") {
//                     recognition.start();
//                     console.log("Ready to receive a color command.");
//                 } else {
//                     outText.textContent = `en-US language pack downloading`;
//                     SpeechRecognition.install({
//                         langs: ["en-US"],
//                         processLocally: true,
//                     }).then((result) => {
//                         if (result) {
//                             outText.textContent = `en-US language pack downloaded. Try again.`;
//                         } else {
//                             outText.textContent = `en-US language pack failed to download. Try again later.`;
//                         }
//                     });
//                 }
//             }
//         );

//         recognition.addEventListener("result", (event) => {
//             const words = event.results[0][0].transcript.toLowerCase();

//             outText.textContent = `You said: ${words}`;
//             // console.log(words)
//             if (words.includes("cheese")) {
//                 let ctx = canvas.getContext("2d");

//                 canvas.width = camerafeed.videoWidth;
//                 canvas.height = camerafeed.videoHeight;

//                 ctx.drawImage(camerafeed, 0, 0);
//             }

//             console.log(`Confidence: ${event.results[0][0].confidence}`);
//         });

//         recognition.addEventListener("speechend", () => {
//             recognition.stop();
//             speakBtn.textContent = `Click to speak`
//         });

//         recognition.addEventListener("nomatch", (event) => {
//             outText.textContent = "I didn't recognize that word!.";
//         });

//         recognition.addEventListener("error", (event) => {
//             outText.textContent = `Error occurred in recognition: ${event.error}`;
//         });
//     }

// })



