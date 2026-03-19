//https://www.youtube.com/watch?v=uk96O7N1Yo0
//This is the reference to draw the single circle.
//This is from youtube channel Colorful Coding.
function Cat()
{
    this.name = "cat";

    this.draw = function()
    {
        push();
        background(0);
        stroke(s1.value(),100,100);
        noFill();

        //start of reference
        angleMode(DEGREES);

        var wave = fourier.waveform();
        
        //left side of canvas
        translate(width/3, height/2); 
        //draw the left eye
        for(var t = -1; t <= 1; t += 2) //draw half a circle, then iterate again to draw the other half.
        {
            beginShape();
            for(var i = 0; i <= 180; i++) //semi-circle
            {
                var index = floor(map(i, 0, 180, 0, wave.length-1));
                var r = map(wave[index], -1, 1, 0, s2.value()); //scale the amplitudes.
                var x = r * sin(i) * t; //x value
                var y = r * cos(i); //y value
                vertex(x,y); //biggest circle
                //end of reference

                vertex(x/4,y); //vertical oval
            }
            endShape();
        }
        //start of reference
        //right side of canvas
        translate(width/3, height/90);
        //draw the right eye
        for(var t = -1; t <= 1; t += 2) //draw half a circle, then iterate again to draw the other half.
        {
            beginShape();
            for(var i = 0; i <= 180; i++) //semi-circle
            {
                var index = floor(map(i, 0, 180, 0, wave.length-1));
                var r = map(wave[index], -1, 1, 0, s2.value()); //scale the amplitudes.
                var x = r * sin(i) * t; //x value
                var y = r * cos(i); //y value
                vertex(x,y); //biggest circle
                //end of reference

                vertex(x/4,y); //vertical oval
            }
            endShape();
        }

        //draw arcs around the eyes
        //innermost arcs, nearest the eyes
        for(var n = 0; n <= 90; n++)
        {
            var radius = map(wave[n], -1, 1, 100, s2.value());
            var x = 70;
            var y = 130;
            arc(x * 2, y, radius, radius, 0, 90); //4th quadrant
            arc(x - 730, y, radius, radius, 90, 180); //3rd quadrant
            arc(x - 730, y - 250, radius, radius, 180, 270); //2nd quadrant
            arc(x * 2, y - 250, radius, radius, 270, 360); //1st quadrant
        }

        //second set of outer arcs
        for(var n = 0; n <= 90; n++)
        {
            var radius = map(wave[n], -1, 1, 80, s2.value()-50);
            var x = 70;
            var y = 130;
            arc((x * 2) + 30, y + 30, radius, radius, 0, 90); //4th quadrant
            arc(x - 760, y + 30, radius, radius, 90, 180); //3rd quadrant
            arc(x - 760, y - 280, radius, radius, 180, 280); //2nd quadrant
            arc((x * 2) + 30, y - 280, radius, radius, 270, 360); //1st quadrant
        }

        //third set of arcs
        //outermost arcs
        for(var n = 0; n <= 90; n++)
        {
            var radius = map(wave[n], -1, 1, 50, s2.value()-150);
            var x = 70;
            var y = 130;
            arc((x * 2) + 70, y + 70, radius, radius, 0, 90); //4th quadrant
            arc(x - 800, y + 70, radius, radius, 90, 180); //3rd quadrant
            arc(x - 800, y - 320, radius, radius, 180, 270); //2nd quadrant
            arc((x * 2) + 70, y - 320, radius, radius, 270, 360); //1st quadrant
        }

        //draw nose
        for(var n = 0; n <= 90; n++)
        {
            var j = map(wave[n], -1, 1, 150, 290);
            triangle(j-525,s2.value()-210,j-480,s2.value()-180,j-435,s2.value()-210);//left, bottom, right corner of the nose respectively
        }
        pop();
        angleMode(RADIANS);
    };
}
