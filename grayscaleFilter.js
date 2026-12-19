/////LEARNT, ADAPTED AND APPLIED THIS FILTER FROM THE COURSERA LESSON VIDEOS//////
function grayscaleFilter(image){ //this function basically converts an image into a grayscale and then increases its brightness by 20%

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels(); //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter
    
    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){
            //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            var redValue = image.pixels[index + 0]; //extracted the red channel
            var greenValue = image.pixels[index + 1]; //extracted the green channel
            var blueValue = image.pixels[index + 2]; //extracted the blue channel

            var gray = (redValue + greenValue + blueValue)/3; //here, we are computing the grayscale value by taking the average of the RGB values

            //adding the 20% increase in brightness, capping the max to 255
            gray = Math.min(gray * 1.2, 255);

            //now all the RGB channels are being equated to become the grayscale filter
            imgOut.pixels[index + 0] = imgOut.pixels[index+1] = imgOut.pixels[index + 2] = gray;

            //the alpha is being set to fully opaque here
            imgOut.pixels[index + 3] = 255;
        }
    }
    //the modified pixels is being applied to the output image
    imgOut.updatePixels();
    return imgOut; //then the image with the modified pixels is being returned as a grayscale image with brightness
}