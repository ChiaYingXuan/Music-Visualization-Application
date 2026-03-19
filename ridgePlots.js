function RidgePlots()
{
    this.name = "ridgeplots";

    var startX; //position x at the bottom of the plot
    var startY; //position y at the bottom of the plot
    var endY; //position y at the top of the plot
    var spectrumWidth; 
    var speed = 0.9;
    var output = []; //array of outputs

    this.onResize = function()
    {
        startX = width/5;
        endY = height/5; //near the top
        startY = height - endY;  //near the bottom
        spectrumWidth = (width * (3/5)); //3 fifths of width
    }

    this.onResize(); //set initial values
    
    this.draw = function()
    {
        background(0);
        stroke(255);
        strokeWeight(2);

        if(frameCount % 10 == 0) // every 10 frames
        {
            addWave();
        }

        for(var i = output.length - 1; i >= 0 ; i--) 
        {
            colorMode(HSB);
            fill(frameCount % 270, 270, 270);
            var wave = output[i];
            beginShape();
            for(var j = 0; j < wave.length; j++)
            {
                wave[j].y -= speed;
                vertex(wave[j].x, wave[j].y);
            }
            endShape();
            //check one value, thus outside for loop
            if(wave[0].y < endY) //if line y is smaller than plot y
            {
                output.splice(i,1); //then remove one element from array at index i
            }
        }
    };

    function addWave()
    {
        var w = fourier.waveform(); //wave
        var outputWave = []; //inner array
        //to scale up amplitudes -1 and 1
        var smallScale = 3;
        var bigScale = 60;

        for(var i = 0 ; i < w.length; i++) //1024 elements/outputs array from waveform.
        {
            if(i % 20 == 0) //take every 20th element of the 1024.
            {
                //generate a series of x and y coordinates, put into inner array, then push into upper array.
                var x = map(i, 0, 1024, startX, startX + spectrumWidth); //x increases along the spectrum width.

                if(i < 1024 * 0.25 || i > 1024 * 0.75) //edges of plot - first and last quarter - to scale by a small amount.
                {
                    var y = map(w[i], -1, 1, -smallScale, smallScale); //maps -1 and 1 to -3 and 3.
                    outputWave.push({x: x, y: startY + y}); //inner array
                }
                else //towards the middle, to scale by a large amount.
                {
                    var y = map(w[i], -1, 1, -bigScale, bigScale); //maps -1 and 1 to -40 and 40.
                    outputWave.push({x: x, y: startY + y}); //inner array
                }
            }
        }
        output.push(outputWave);
    }
}