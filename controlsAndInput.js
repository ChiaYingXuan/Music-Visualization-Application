//Constructor function to handle the onscreen menu, keyboard and mouse
//controls
function ControlsAndInput(){
	
	this.menuDisplayed = false;
	
	//playback button displayed in the top left of the screen
	this.playbackButton = new PlaybackButton();

	//make the window fullscreen or revert to windowed
	this.mousePressed = function(){
		//check if the playback button has been clicked
        this.playbackButton.hitCheck();
	};
	
	//responds to keyboard presses
	//@param keycode the ascii code of the keypressed
	this.keyPressed = function(keycode){
		console.log(keycode);
		if(keycode == 32){
			this.menuDisplayed = !this.menuDisplayed;
		}

		if(keycode > 48 && keycode < 58){
			var visNumber = keycode - 49;
			vis.selectVisual(vis.visuals[visNumber].name); 
		}

		//Make the sliders disappear from visualizations 1 to 4 when keys are pressed
		if(keycode > 48 && keycode < 53)
		{
			s1.position(-200);
			p1.position(-200);
			s2.position(-200);
			p2.position(-200);
			s3.position(-200);
			p3.position(-200);
		}
		//return sliders to original positions
		//visualization 5
		else if(keycode == 53)
		{
			s1.position(1400, 100);
			p1.position(1340, 85);
			s2.position(1400, 130);
			p2.position(1340, 115);
			s3.position(-200);
			p3.position(-200);
		}
		//visualization 6
		else if(keycode == 54)
		{
			s1.position(1400, 100);
			p1.position(1340, 85);
			s2.position(-200);
			p2.position(-200);
			s3.position(1400, 130);
			p3.position(1260, 115);
		}
	};

	//draws the playback button and potentially the menu
	this.draw = function(){
		push();
		fill("white");
		stroke("black");
		strokeWeight(2);
		textSize(34);

		//playback button 
		this.playbackButton.draw();
		//only draw the menu if menu displayed is set to true.
		if(this.menuDisplayed){
			text("Select a visualisation:", 100, 40);
			this.menu();
		}	
		pop();
	};

	this.menu = function(){
		//draw out menu items for each visualisation
		for (var i = 0; i < vis.visuals.length; i++)
            {
                text((i+1) + ":" + vis.visuals[i].name, 100, 40 + (i+1) * 40); //i+1 starts from 1 as 0+1
            }
	};
}


