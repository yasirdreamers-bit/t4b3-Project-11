

var speechRecognition = window.webkitSpeechRecognition;

var recognition = new speechRecognition();

var box = document.getElementById("box");
var chead = document.getElementById("chead");
var pic = document.getElementById("pic");

function startRec(){
	recognition.start();
	box.innerText = "Listening..";
}


recognition.onresult = function(event){
	console.log(event.results[0][0].transcript);
	var voiceIn = event.results[0][0].transcript;
	box.innerText = voiceIn;
	voiceIn = voiceIn.toLowerCase();

	if(voiceIn.includes("my selfie please")){
		Webcam.attach("camera");
		var synth = window.speechSynthesis;
		var want = "Taking your selfie.  3,2,1, action!";
		var utter = new SpeechSynthesisUtterance(want);
		synth.speak(utter);
		
		setTimeout(function(){
			capture();
		}, 4000);
	}

}

function capture(){
	Webcam.snap(function(data_uri){
		pic.innerHTML = '<img src="'+data_uri+'" id="selfie">';
	})
	chead.innerText = "Captured Selfie";
}
