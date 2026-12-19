/////LEARNT, ADAPTED AND APPLIED THIS FILTER FROM THE COURSERA LESSON VIDEOS//////
//threshold for the red channel
function rThreshold(image){ //this function strips out the other colour channels and only keeps the red channel but also makes use of the threshold to control the intensity of the red channel

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels();  //the pixels of new image is loaded
    image.loadPixels();  //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter
    
    var thresholdValue = rSlider.value(); //to get the value from the slider

     //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

            //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            var r = image.pixels[index + 0];//the red channel

            //if the r channel value is more than the threshold value, then the intensity of the red channel will vary accordingly
            if(r > thresholdValue){
                imgOut.pixels[index + 0] = r; //to keep the red channel
                imgOut.pixels[index+ 1] = 0; //to remove the green channel
                imgOut.pixels[index + 2] = 0; // to remove the blue channel
            }
            //else, red channel also gets removed and the image becomes completely black
            else{
                imgOut.pixels[index + 0] = 0; //to remove the red channel
                imgOut.pixels[index+ 1] = 0; //to remove the green channel
                imgOut.pixels[index + 2] = 0; // to remove the blue channel
            }
            
            imgOut.pixels[index + 3] = 255; //keeping the alpha channel at full opacity
        }
    }
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut;  //then the image with the modified pixels is being returned as an image with only the red channel and it varies according to the threshold value
}
//threshold for the green channel
function gThreshold(image){  //this function strips out the other colour channels and only keeps the green channel but also makes use of the threshold to control the intensity of the green channel

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels();  //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter

    var thresholdValue = gSlider.value(); //to get the value from the slider
    
    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

             //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            var g = image.pixels[index + 1]; //the green channel

            //if the g channel value is more than the threshold value, then the intensity of the green channel will vary accordingly
            if(g > thresholdValue){
                imgOut.pixels[index + 0] = 0; //to remove the red channel
                imgOut.pixels[index+ 1] = g; //to keep the green channel
                imgOut.pixels[index + 2] = 0; // to remove the blue channel
            }
            //else, green channel also gets removed and the image becomes completely black
            else{
                imgOut.pixels[index + 0] = 0; //to remove the red channel
                imgOut.pixels[index+ 1] = 0; //to remove the green channel
                imgOut.pixels[index + 2] = 0; // to remove the blue channel
            }
             //the alpha is being set to fully opaque here
            imgOut.pixels[index + 3] = 255;
        }
    }
    imgOut.updatePixels();  //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with only the green channel and it varies according to the threshold value
}
//threshold for the blue channel
function bThreshold(image){ //this function strips out the other colour channels and only keeps the blue channel but also makes use of the threshold to control the intensity of the blue channel

    //a blank new image with the same dimensions as the input iamge is created
    var imgOut = createImage(image.width, image.height);
    imgOut.loadPixels(); //the pixels of new image is loaded
    image.loadPixels(); //pixels of the input image is loaded so that now the pixels of this image can manipulated to apply the filter

    var thresholdValue = bSlider.value(); //to get the value from the slider
    
    //this is where we loop through every pixel in the image by going over the x and y coordinates
    for(let x = 0; x < imgOut.width; x++){
        for(let y = 0; y <imgOut.height; y++){

            //since each pixel has 4 values of R, G, B and A, we calculate the index of the pixels and then multiply it by 4
            var index = (x + y * imgOut.width)*4;

            var b = image.pixels[index + 2]; //the blue channel

             //if the b channel value is more than the threshold value, then the intensity of the blue channel will vary accordingly
            if(b > thresholdValue){
                imgOut.pixels[index + 0] = 0; //to remove the red channel
                imgOut.pixels[index+ 1] = 0; //to remove the green channel
                imgOut.pixels[index + 2] = b; // to keep the blue channel
            }
            //else, blue channel also gets removed and the image becomes completely black
            else{
                imgOut.pixels[index + 0] = 0; //to remove the red channel
                imgOut.pixels[index+ 1] = 0; //to remove the green channel
                imgOut.pixels[index + 2] = 0; // to remove the blue channel
            }
           //the alpha is being set to fully opaque here
            imgOut.pixels[index + 3] = 255;
        }
    }
    imgOut.updatePixels(); //the modified pixels is being applied to the output image
    return imgOut; //then the image with the modified pixels is being returned as an image with only the blue channel and it varies according to the threshold value
}