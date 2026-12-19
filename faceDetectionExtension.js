/////CREDITS & RESOURCES: https://idmnyu.github.io/p5.js-image/index.html 
//for my extension, I came across this valuable resource online and 
//I was inspired to adopt the 'sepia', 'anaglyph-3D' and 'psychedelic-colour' filters
//and made a mini photobooth/poloroid extension using it and these filters can
//changed by the user by using the keystrokes just like how in photobooths,
//we are given clickers to play around with the filters

//2nd extension resource: https://www.youtube.com/watch?v=PBPOZ5mscp8 and 
// the p5.js sketch: https://editor.p5js.org/shfitz/sketches/W2WKDm0dn
//by adapting and implementing this filter on my webcam live feed, I have made enhancements
//to it by having a mousePressed function which will change the number of sides of the
//polygons being drawn on the screen
////////////////////PHOTO BOOTH FILTERS////////////////////
function photoBoothFilters(image){ 
    //this function acts as a photobooth, displaying different filters on the polaroid by using the keystrokes

     //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels(); //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter
    
    if(modeOfFilter === 'sepia'){ //sepia filter

        //this is where we loop through every pixel in the image by going over the x and y coordinates
        for(let x = 0; x < imgOut.width; x++){
            for(let y = 0; y <imgOut.height; y++){

                //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
                var index = (x + y * imgOut.width)*4;
    
                var redValue = image.pixels[index + 0]; //the red channel
                var greenValue = image.pixels[index + 1]; //the green channel
                var blueValue = image.pixels[index + 2]; //the blue channel
    
                //sepia filter conversions!
                var tredValue = redValue * 0.393 + greenValue * 0.769 + blueValue * 0.189;
                var tgreenValue = redValue * 0.349 + greenValue * 0.686 + blueValue * 0.168;
                var tblueValue = redValue * 0.272 + greenValue * 0.534 + blueValue * 0.131;
                
                imgOut.pixels[index+0] = tredValue; //red channel changed to tredValue
                imgOut.pixels[index+1] = tgreenValue; //green channel chanhed to tgreenValue
                imgOut.pixels[index+2] = tblueValue; //blue channel changed to tBlueValue
                imgOut.pixels[index + 3] = 255; //keeping the alpha channel at full opacity
            }
        }
    }

    if(modeOfFilter === 'anaglyph-3D'){ //anaglyph-3D filter

        //this is where we loop through every pixel in the image by going over the x and y coordinates
        for(let x = 0; x < imgOut.width; x++){
            for(let y = 0; y <imgOut.height; y++){

                //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
                var index = (x + y * imgOut.width)*4;
    
                var redValue = image.pixels[index + 0]; //the red channel
                var greenValue = image.pixels[index + 1]; //the green channel
                var blueValue = image.pixels[index + 2]; //the blue channel
                
                //keeping all the values(Green and Blue) the same except for the red channel as we are inverting it!
                imgOut.pixels[index+0] = 255 - redValue;
                imgOut.pixels[index+1] = greenValue;
                imgOut.pixels[index+2] = blueValue;
                imgOut.pixels[index + 3] = 255; //keeping the alpha channel at full opacity
            }
        }

    }

    if(modeOfFilter === 'psychedelic-colour'){
        //this is where we loop through every pixel in the image by going over the x and y coordinates
        for(let x = 0; x < imgOut.width; x++){
            for(let y = 0; y <imgOut.height; y++){

                //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
                var index = (x + y * imgOut.width)*4;
    
                var redValue = image.pixels[index + 0]; //the red channel
                var greenValue = image.pixels[index + 1]; //the green channel
                var blueValue = image.pixels[index + 2]; //the blue channel
                
                ////keeping all the values(Red and Blue) the same except for the blue channel as we are inverting it!
                imgOut.pixels[index+0] = redValue;
                imgOut.pixels[index+1] = 255 - greenValue;
                imgOut.pixels[index+2] = blueValue;
                imgOut.pixels[index + 3] = 255; //keeping the alpha channel at full opacity
            }
        }

    }
    
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with the respective filters
}

function drawPolygonVisualizer() { //this function is used to generate a visualisation on the web cam feed using polygons

    video.loadPixels(); //the pixels from the webcam video is being loaded
    displayGraphics.background(255, 30); //here we are making a light background with a little bit of transparency

    const stepSize = 10; //the spacing between the polygons being drawn

    //here we are iterating through the video pixels by the step size
    for (let y = 0; y < video.height; y += stepSize) {
        for (let x = 0; x < video.width; x += stepSize) {

            const i = y * video.width + x; //here we are calculating the pixel index; since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4

            //here we are calculating the darkness levels by getting the average of the RGB values(grayscale) and then inverting the brightness
            const darkness =
                (255 -
                    (video.pixels[i * 4] +
                        video.pixels[i * 4 + 1] +
                        video.pixels[i * 4 + 2]) /
                        3) /
                255;

            //here, the size of the polygons are being adjusted based on the darkness levels
            const w = stepSize * darkness;

            //here, the colours are being enhanced by increasing its brightness but capping at 255 because of the rgb pixels range
            const [redValue, greenValue, blueValue] = [
                min(video.pixels[i * 4] * 1.5, 255),
                min(video.pixels[i * 4 + 1] * 1.5, 255),
                min(video.pixels[i * 4 + 2] * 1.5, 255),
            ];

            displayGraphics.push();
            displayGraphics.translate(x + stepSize / 2, y + stepSize / 2); //the origin is being translated to the center of the each of the step
            displayGraphics.noFill();
            displayGraphics.stroke(redValue, greenValue, blueValue, darkness * 255); //here the stroke colour is being set with transparency and it is based on the darkness levels
            displayGraphics.strokeWeight(darkness * 2); //the stroke thickness is also based on the darkness level
            displayGraphics.rotate(rot); //here, we are rotating the polygons

            //the polygons are being drawn at the calculated position and size
            drawPolygon(displayGraphics, 0, 0, w, shapeMode);

            displayGraphics.pop();
        }
    }

    rot += 0.01; //the polygons are being rotated slightly
}

function drawPolygon(polygonDrawing, x, y, radius, npoints) { //this is the function to draw with npoints - n number of the sides
    polygonDrawing.beginShape();
    for (let i = 0; i < npoints; i++) {
      let angle = TWO_PI * i / npoints; //the angle is being calculated for each vertex
      let vx = x + cos(angle) * radius; //here, i am calculating the x coordinate of the vertex
      let vy = y + sin(angle) * radius; //here, i am calculating the y coordinate of the vertex
      polygonDrawing.vertex(vx, vy); //then i add the vertex to the shape 
    }
    polygonDrawing.endShape(CLOSE); //finally, i close the shape to form a complete polygon
  }

