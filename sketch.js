//global for the controls and input 
var controls = null;
//store visualisations in a container
var vis = null;
//variable for the p5 sound object
var sound = null;
//variable for p5 fast fourier transform
var fourier;
//variables for sliders
var s1;
var s2;
var s3;
//variables for text for sliders
var p1;
var p2;
var p3;

function preload(){
	soundFormats('mp3');
	sound = loadSound('assets/stomper_reggae_bit.mp3');
}

function setup(){
	createCanvas(windowWidth, windowHeight);
	background(0);
	controls = new ControlsAndInput();
    
	//instantiate the fft object
	fourier = new p5.FFT();

	//create a new visualisation container and add visualisations
	vis = new Visualisations();
	vis.add(new Spectrum());
	vis.add(new WavePattern());
	vis.add(new Needles());
	vis.add(new RidgePlots());
	vis.add(new Cat());
	vis.add(new Particles());

	//slider 1 to control colours
	colorMode(HSB);
	s1 = createSlider(0,360,190,40);
	s1.position(1400, 100).style('width', '100px');
	p1 = createP('colours');
	p1.position(1340, 85).style('color', '#ffffff');
	
    //slider 2 to control the size
	s2 = createSlider(150,400,250);
	s2.position(1400, 130).style('width', '100px');
	p2 = createP('size');
	p2.position(1340, 115).style('color', '#ffffff');

	//slider 3 to control the amount of particles
	s3 = createSlider(200,3000,1000);
	s3.position(1400, 130).style('width', '100px');
	p3 = createP('amount of particles');
	p3.position(1260, 115).style('color', '#ffffff');
}

function draw(){
	background(0);
	//draw the selected visualisation
	vis.selectedVisual.draw();
	//draw the controls on top.
	controls.draw();
}

function mouseClicked(){
	controls.mousePressed();
}

function keyPressed(){
	controls.keyPressed(keyCode);
}

//when the window has been resized. Resize canvas to fit 
//if the visualisation needs to be resized call its onResize method
function windowResized(){
	resizeCanvas(windowWidth, windowHeight);
	if(vis.selectedVisual.hasOwnProperty('onResize')){
		vis.selectedVisual.onResize();
	}
}
