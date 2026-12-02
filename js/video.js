var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	//PAGE LOAD
	video = document.querySelector("#player1");

    video.autoplay = false;
	console.log("Auto play is set to false");

    video.loop = false;
	console.log("Loop is set to false");

});

document.querySelector("#play").addEventListener("click", function() {
	//PLAY BUTTON
	console.log("Play Video");
	video.play();

	document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	//PAUSE BUTTON
	console.log("Pause Video");
    video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
	//SLOW DOWN BUTTON
	console.log("Slow down video");
    video.playbackRate *= 0.9;

    console.log("Speed is: ", video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	//SPEED UP BUTTON
	console.log("Speed up video");
    video.playbackRate /= 0.9;

    console.log("Speed is: ", video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	//SKIP AHEAD
	console.log("Skip ahead");
    if (video.currentTime + 10 > video.duration) {
        video.currentTime = 0;
    } else {
        video.currentTime += 10;
    }

    console.log("Video current time is: ", video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	//MUTE
    if (video.muted == false) {
        video.muted = true;
		console.log("Mute");
        document.querySelector("#mute").innerHTML = "Unmute";
    } else {
        video.muted = false;
		console.log("Unmute");
        document.querySelector("#mute").innerHTML = "Mute";
    }
});

document.querySelector("#slider").addEventListener("input", function() {
	//VOLUME SLIDER
    video.volume = document.querySelector("#slider").value / 100;
    document.querySelector("#volume").innerHTML = video.volume * 100 + "%";
	console.log("The current value is ", video.volume);
	console.log(document.querySelector("#volume"));
});

document.querySelector("#vintage").addEventListener("click", function() {
	//STYLED
	console.log("Old school style");
    video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	//ORIGINAL
	console.log("Original style");
    video.classList.remove("oldSchool");
});


