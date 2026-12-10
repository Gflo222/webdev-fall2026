/* ---- LEVEL 2: OPEN AND CLOSE THE MODAL ---- */

function openModal(){
    document.getElementById("video-modal").showModal();
}


function closeModal(){
    document.getElementById("video-modal").close();
}



/* ---- LEVEL 3: STOP THE VIDEO WHEN THE MODAL CLOSES ---- */

function stopVideo(){
    const video = document.getElementById("video");
    video.src = video.src;
}


/* ---- LEVEL 4 (STRETCH): JAVASCRIPT ACCORDION ---- */

// TODO 12: Make clicking a question open its answer and
//          close all the others.
//          Follow Step 4.3 in the guide.

