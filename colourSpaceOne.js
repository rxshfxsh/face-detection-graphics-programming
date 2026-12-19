///FOUND THE RGB TO CMY COLOUR CONVERSION FROM THE ColourSpaceConversion.pdf///
///cyanValue = 1 - RED
//magentaValue = 1 - GREEN
//yellowValue = 1 - BLUE


function CMYcolourSpace(image){ //this function does pixel manipulation to convert the RGB values into the CMY values

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels(); //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter

    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

            //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            var redValue = image.pixels[index + 0]; //the red channel
            var greenValue = image.pixels[index + 1]; //the green channel
            var blueValue = image.pixels[index + 2]; //the blue channel

            ///cyanValue = 1 - RED
            //magentaValue = 1 - GREEN
            //yellowValue = 1 - BLUE
            var cyanValue = 255 - redValue;
            var magentaValue = 255 - greenValue;
            var yellowValue = 255 - blueValue;

            //HERE, we are manipulating the RGB values to become the CMY values
            imgOut.pixels[index + 0] = cyanValue; 
            imgOut.pixels[index+ 1] = magentaValue; 
            imgOut.pixels[index + 2] = yellowValue; 

            //keeping the alpha channel at full opacity
            imgOut.pixels[index + 3] = 255;


        }
    }
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with the CMY values instead of the RGB values
}

function CMYthreshold(image){ //this function does pixel manipulation to convert the RGB values into the CMY values. However, the intensity of the CMY values depend on the threshold value

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels();  //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter

    //to get the threshold value from the slider
    var thresholdValue = CMYslider.value();

    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

            //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            var redValue = image.pixels[index + 0]; //the red channel
            var greenValue = image.pixels[index + 1]; //the green channel
            var blueValue = image.pixels[index + 2]; //the blue channel

            ///cyanValue = 1 - RED
            //magentaValue = 1 - GREEN
            //yellowValue = 1 - BLUE
            var cyanValue = 255 - redValue;
            var magentaValue = 255 - greenValue;
            var yellowValue = 255 - blueValue;


            //here, if the CMY values are smaller than the threshold value, the intensity of the CMY value vary accordingly
            if(cyanValue < thresholdValue && 
                magentaValue < thresholdValue && 
                yellowValue < thresholdValue){
                imgOut.pixels[index + 0] = cyanValue; 
                imgOut.pixels[index+ 1] = magentaValue; 
                imgOut.pixels[index + 2] = yellowValue; 
            }
            //else, the pixels will return back to the RGB values
            else{
                imgOut.pixels[index + 0] = redValue; 
                imgOut.pixels[index+ 1] = greenValue; 
                imgOut.pixels[index + 2] = blueValue; 
            }
            imgOut.pixels[index + 3] = 255; //keeping the alpha channel at full opacity

        }
    }
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with the CMY values and it varies according to the threshold value, if not it will be reverted back to the RGB value
}