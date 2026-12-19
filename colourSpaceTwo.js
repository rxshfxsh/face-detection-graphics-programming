///FOUND THE RGB TO HSV COLOUR CONVERSION FROM THE ColourSpaceConversion.pdf///
///Saturation, S = (maximumValue - minimumValue)/maximumValue --- whereby the (maximumValue - minimumValue) = difference
//Value, V = the maximumValue value
//Hue, H is calculated by using the rgb values where the new rgb values would be new R = (maximumValue - R)/(differenceValue) and so on

function HSVcolourSpace(image){ //this function converts the RGB values of the image into HSV

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);

    imgOut.loadPixels(); //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter

    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

            //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            //dividing it by 255 to normalise the rgb values to be between 0 and 1
            var redValue = image.pixels[index + 0]/255;
            var greenValue = image.pixels[index + 1]/255;
            var blueValue = image.pixels[index + 2]/255;

            //to find the maximumValue and minimumValue values among the rgb values and then we find the difference between the maximumValue and minimumValue value in the differenceValue variable
            var maximumValueimumValue = Math.max(redValue, greenValue, blueValue); //formula: maximumValue = maximumValue(R, G, B)
            var minimumValue = Math.min(redValue, greenValue, blueValue); //formula: minimumValue = minimumValue(R, G, B)
            var differenceValue = maximumValueimumValue - minimumValue; //getting this difference inorder to calculate saturation later by its formula: S = (differenceValue)/maximumValue

            //here A
            var hueValue = 0;
            var saturationValue = 0;
            var valueMax = maximumValueimumValue; //formula: V = maximumValue


            if(maximumValueimumValue !== 0){
                saturationValue = differenceValue / maximumValueimumValue; //formula: S = (differenceValue)/maximumValue
            }
            else{
                saturationValue = 0;
            }

            //end A: at this section, we are computing the saturation

            //start B, basically at this part as long as differenceValue is not equal to 0, the different formulas are being calculated to get the Hue value
            if(differenceValue !== 0){
                if(redValue === maximumValueimumValue){
                    hueValue = ((greenValue - blueValue)/ differenceValue) % 6; // we are % by 6 to make sure that the computed value stays within the range of 0 to 6 before multiplying by 60 
                }
                else if(greenValue === maximumValueimumValue){
                    hueValue = ((blueValue - redValue)/ differenceValue) + 2;
                }
                else{
                    hueValue = ((redValue - greenValue)/ differenceValue) + 4;
                }

                hueValue = Math.round(hueValue * 60); //before this, we were computing hue to be within the range of 0 to 6. then, we are multiplying it by 60 so that it can mapped from 0 degrees to 360 degrees according to the colour wheel

                // in the case whereby there is a negative value for the Hue value, we are making them positive again by 360 so that it can fit back into the colour wheel.
                if (hueValue < 0){
                    hueValue += 360;
                }
            }
            //end B: this is compute Hue (h)

            //here, we are converting the HSV values to the 0 - 255 range for image representation
            imgOut.pixels[index + 0] = hueValue / 360 * 255; //H = (H/360) * 255
            imgOut.pixels[index+ 1] = saturationValue * 255; //S * 255
            imgOut.pixels[index + 2] = valueMax * 255; //V * 255
            imgOut.pixels[index + 3] = 255; //aplha to be kept as fully opaque
        }
    }
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with RGB values conerted into HSV
}

function HSVthreshold(image){ //this function converts the RGB values of the image into HSV

     //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels(); //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter
    var thresholdValue = HSVslider.value(); //to get the value from the slider

    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

             //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            //dividing it by 255 to normalise the rgb values to be between 0 and 1
            var redValue = image.pixels[index + 0]/255;
            var greenValue = image.pixels[index + 1]/255;
            var blueValue = image.pixels[index + 2]/255;

            //to find the maximumValue and minimumValue values among the rgb values and then we find the difference between the maximumValue and minimumValue value in the differenceValue variable
            var maximumValue = Math.max(redValue, greenValue, blueValue); //formula: maximumValue = maximumValue(R, G, B)
            var minimumValue = Math.min(redValue, greenValue, blueValue); //formula: minimumValue = minimumValue(R, G, B)
            var differenceValue = maximumValue - minimumValue; //getting this difference inorder to calculate saturation later by its formula: S = (differenceValue)/maximumValue

            //here A
            var hueValue = 0;
            var saturationValue = 0;
            var valueMax = maximumValue; //formula: V = maximumValue


            if(maximumValue !== 0){
                saturationValue = differenceValue / maximumValue; //formula: S = (differenceValue)/maximumValue
            }
            else{
                saturationValue = 0;
            }

            //end A: at this section, we are computing the saturation

            //start B, basically at this part as long as differenceValue is not equal to 0, the different formulas are being calculated to get the Hue value
            if(differenceValue !== 0){
                if(redValue === maximumValue){
                    hueValue = ((greenValue - blueValue)/ differenceValue) % 6; // we are % by 6 to make sure that the computed value stays within the range of 0 to 6 before multiplying by 60 
                }
                else if(greenValue === maximumValue){
                    hueValue = ((blueValue - redValue)/ differenceValue) + 2;
                }
                else{
                    hueValue = ((redValue - greenValue)/ differenceValue) + 4;
                }

                hueValue = Math.round(hueValue * 60); //before this, we were computing hue to be within the range of 0 to 6. then, we are multiplying it by 60 so that it can mapped from 0 degrees to 360 degrees according to the colour wheel

                // in the case whereby there is a negative value for the Hue value, we are making them positive again by 360 so that it can fit back into the colour wheel.
                if (hueValue < 0){
                    hueValue += 360;
                }
            }
            //end B: this is compute Hue (h)


            if(hueValue < thresholdValue){
                imgOut.pixels[index] = hueValue / 360 * 255; //H = (H/360) * 255
                imgOut.pixels[index + 1] = saturationValue * 255; //S * 255
                imgOut.pixels[index + 2] = valueMax * 255; //V * 255

            }
            else{
                imgOut.pixels[index] = 255;
                imgOut.pixels[index + 1] = 255;
                imgOut.pixels[index + 2] = 255;
            }
            imgOut.pixels[index + 3] = 255; //aplha to be kept as fully opaque
        }
    }
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with RGB values conerted into HSV and now it depends on the threshold value once the hueValue is greater than the threshold value, the image will become white
}