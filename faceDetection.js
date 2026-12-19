//STILL WORKING ON THE BLUR FILTER AND THE PIXELATE FILTER!!
function faceGreyFilter(x, y, w, h) {
    
    if(modeOfFilter === 'grayscale'){
        let faceRegion = faceCapture.get(x, y, w, h); //here, we are getting the region where the face is detected
        faceRegion.loadPixels(); //pixels of that region is being loaded

        //here we are looping through the RGBA values
        for (let i = 0; i < faceRegion.pixels.length; i += 4) 
        {
            let redValue = faceRegion.pixels[i + 0]; //red channel
            let greenValue = faceRegion.pixels[i + 1]; //green channel
            let blueValue = faceRegion.pixels[i + 2]; //blue channel

            let gray = (redValue + greenValue + blueValue) / 3; // Convert to grayscale by using the average method
            faceRegion.pixels[i] = gray; ///converted red channel to gray
            faceRegion.pixels[i + 1] = gray; //convert green channel to gray
            faceRegion.pixels[i + 2] = gray; //convert blue channel to gray
        }
    
        faceRegion.updatePixels(); //update the modified pixels for the detected face rectangle here
    
        //then we draw the rectangle over the face detection rectangle with the grayscale filter image
        image(faceRegion, x + 9.5, y + 710, w, h);
    }
}

function faceCMYFilter(x, y, w, h){
    if(modeOfFilter === 'CMY'){
        let faceRegion = faceCapture.get(x, y, w, h); //here, we are getting the region where the face is detected
        faceRegion.loadPixels(); //pixels of that region is being loaded

        //here we are looping through the RGBA values
        for (let i = 0; i < faceRegion.pixels.length; i += 4) 
        {
            let redValue = faceRegion.pixels[i + 0]; //red channel
            let greenValue = faceRegion.pixels[i + 1]; //green channel
            let blueValue = faceRegion.pixels[i + 2]; //blue channel

            //ColourSpaceConversion.pdf///
            ///cyanValue = 1 - RED
            //magentaValue = 1 - GREEN
            //yellowValue = 1 - BLUE
            var cyanValue = 255 - redValue; //cyan value
            var magentaValue = 255 - greenValue; //magenta value
            var yellowValue = 255 - blueValue; //yellow value

            faceRegion.pixels[i + 0] = cyanValue; //red channel becomes the cyan value
            faceRegion.pixels[i+ 1] = magentaValue; //green channel becomes the magenta value
            faceRegion.pixels[i + 2] = yellowValue; //blue channel becomes the yellow value

            faceRegion.pixels[i + 3] = 255; //keeping the alpha channel at full opacity

        }

        faceRegion.updatePixels(); //update the modified pixels for the detected face rectangle here

         //then we draw the rectangle over the face detection rectangle with the CMY filter image
        image(faceRegion, x + 9.5, y + 710, w, h);
   }  
}