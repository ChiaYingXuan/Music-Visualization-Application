function Spectrum(){
	this.name = "spectrum";
	this.draw = function(){
		push();
		var spectrum = fourier.analyze();
		noStroke();
		colorMode(RGB);
        
        //spectrum[i], which is the amplitude values are mapped from green to red.
        var green = color(0,255,0);
        var red = color(255,0,0);
        
		for (var i = 0; i < spectrum.length; i++){
			var y = map(i, 0, spectrum.length, 0, height);//changed var x to y, mapped length of the spectrum to height of canvas so that spectrum will be on the y axis and hence will be horizontal.
		    var h = map(spectrum[i], 0, 255, 0, width); //Width of the spectrum is mapped to 255.
            var c = lerpColor(green, red, spectrum[i]/255); //start from green, stop at red.
            fill(c);
            rect(0, y, h, height/spectrum.length);
        }
        //Make the sliders disappear from visualization 1 when initially loaded
		noFill();
		s1.position(-200);
		p1.position(-200);
		s2.position(-200);
		p2.position(-200);
		s3.position(-200);
		p3.position(-200);

		pop();
	};
}


