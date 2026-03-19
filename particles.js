//https://www.youtube.com/watch?v=sZBfLgfsvSk
//Reference is from youtuber Barney Codes
function Particles()
{
    this.name = "particles";

    var particles = [];
    const num = 3000;

    const noiseScale = 0.01/2; //used to scale down values

    this.draw = function()
    {
        background(0);
        stroke(s1.value(),100,100);
        strokeWeight(2);

        var wave = fourier.waveform();
    
        //start of reference
        for(var i = 0; i < s3.value(); i++) 
        {
            particles.push(createVector(random(windowWidth), random(windowHeight)));
            var p = particles[i];
            point(p.x, p.y); //draw particles

            //not in the reference
            var index = floor(map(i, 0, num, 0, wave.length-1));
            var r = map(wave[index], -1, 1, 100, 300);
            //end

            var n = noise(p.x * noiseScale, p.y * noiseScale); //between 0 and 1
            var a = TWO_PI * n + r; //added r to make the particles move according to the music.
            p.x += cos(a) * 3;
            p.y += sin(a) * 5;
            
            //if particle is not in the screen, give a new random position within the screen.
            //new particle will generate again within the screen.
            if(!onScreen(p)) 
            {
                p.x = random(windowWidth);
                p.y = random(windowHeight);
            }
        }
    }
    
    //when vector is on the screen
    function onScreen(v) 
    {
        return v.x >= 0 && v.x <= windowWidth && v.y >= 0 && v.y <= windowHeight;
    }
    //end of reference
}