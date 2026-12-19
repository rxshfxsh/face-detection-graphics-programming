var video; //used as capture for the webcam
var captureButton; //button the capture the web cam image
var capturedImage; //captured web cam image
var rSlider; //red slider
var gSlider; //green slider
var bSlider; //blue slider
var CMYslider; //colour space 1 slider
var HSVslider; //colour space 2 slider
////////////////////////////////////////
// face detection
var detector; //this is the main detector variable that will process the face detection
var classifier = objectdetect.frontalface; //this is the
//classifier variable that uses the face detection library to detect the front face

var faceCapture; //this is capture the (secondary)web cam video for face detection
var faceImg; //this is the image buffer variable to process and detect faces
var faces; //this variable is used to store the array of the 'detected frontal face'
//////////////////////////////////
var w = 160; //width as per the coursework instructions
var h = 120; //height as per the coursework instructions

let modeOfFilter; //variable to store the filter mode
/////////////////////////////
//polygons moving extension
let displayGraphics; //variable to be used to store the offscreen buffer to store the moving polygons (extension)
let rot; //this variables controls the rotation of the polygons
let shapeMode = 3; //starting of the sides of the polygon will be 3 - triangle
///////////////////////////////////////////
function setup() {
    createCanvas(1000,1000);
    pixelDensity(1); //this is to ensure that the pixel density is the same across all displays
    displayGraphics = createGraphics(320, 240); //this is to create the graphics for the polygon filter!(offscreen buffer)

    //to initialise the webcam video
    video = createCapture(VIDEO);
    video.size(320, 240);
    video.hide();

    //creating a button to take the webcam picture
    captureButton = createButton('save picture');
    captureButton.position(40, 150);
    captureButton.mousePressed(takePicture);
    
    faceDSetup(); //the set up for the face detection

}

function faceDSetup(){
    //this is where i have created the second video capture for the face detection
    faceCapture = createCapture(VIDEO);
    faceCapture.size(w, h);
    faceCapture.hide();
    
    //the scaleFactor tells it approximately how big do I expect the face has to be and a 
    // classifier - basically telling it okay its a frontal face
    var scaleFactor = 1.2;

    //this variable initialises the face detector with the width, height, scale factor and classifier
    detector = new objectdetect.detector(w, h, scaleFactor, classifier);

    //the empty image buffer is created to process the face detection
    faceImg = createImage(w, h);
}

function draw() {
    background(125); //background to be gray
    if(modeOfFilter === 'polygon'){ 
        //when the key is pressed and the modeOfFilter is 'polygon', this function will be called
        drawPolygonVisualizer();
    }
    image(video, 600, 10, 320, 240); //this is the live web cam video
    
    video.loadPixels();
    if(modeOfFilter === "polygon"){
        //when the key is pressed and the modeOfFilter is 'polygon', the graphics will be activated on 
        // the web cam video
        image(displayGraphics, 600, 10, 320, 240);
    }


    if(capturedImage){
        //text to guide the users as to how to use my application
        text('Key 6: Polygons!', 700, 270);
        text('Click your mouse to change', 680, 300);
        text('the sides of the polygon!', 680, 320);
        //first web cam image
        image(capturedImage, 10, 30, w, h);
        strokeWeight(1);
        fill(0);
        noStroke();
        textSize(15);
        text('Webcam Image', 40, 25);
        //grayscale web cam image
        image(grayscaleFilter(capturedImage), 200, 30, w, h);
        text('Grayscale + 20% Brightness Image', 200, 25);
        //rgb channel filters on the web cam image
        image(rChannel(capturedImage), 10, 220, w, h);
        text('Red Channel', 40, 210);
        image(gChannel(capturedImage), 200, 220, w, h);
        text('Green Channel', 230, 210);
        image(bChannel(capturedImage), 390, 220, w, h);
        text('Blue Channel', 430, 210);
        
        //rgb threshold filters on the web cam image
        image(rThreshold(capturedImage), 10, 370, w, h);
        text('Red with Threshold', 25, 365);
        image(gThreshold(capturedImage), 200, 370, w, h);
        text('Green with Threshold', 210, 365);
        image(bThreshold(capturedImage), 390, 370, w, h);
        text('Blue with Threshold', 410, 365);

        //second webcam image
        image(capturedImage, 10, 540, w, h);
        text('2nd Webcam Image', 25, 535);

        //colour space 1 on web cam image
        image(CMYcolourSpace(capturedImage), 200, 540, w, h);
        text('Colour Space 1: CMY', 210, 535);
        image(HSVcolourSpace(capturedImage), 390, 540, w, h);
        text('Colour Space 2: HSV', 400, 535);

        //colour space threshold on web cam image
        image(CMYthreshold(capturedImage), 200, 710, w, h);
        text('CS 1 with threshold', 210, 700);
        image(HSVthreshold(capturedImage), 390, 710, w, h);
        text('CS 2 with threshold', 400, 700);
        
        //face detection labelling & instructions
        text('Face Detection &', 25, 685);
        text('Replaced Images', 25, 700);
        text('Key 1: Grayscale Filter', 20, 850);
        text('Key 2: CMY Filter', 20, 870);

        detectFaces(); //to run the face detction function
        fill(255);
        rect(690, 370, w + 20, h + 80);

        //photobooth pictures filters ---- EXTENSION!!!!!
        image(capturedImage, 700, 400, w, h); //captured webcam image first
        noStroke();
        fill(255, 0, 0);
        text("Welcome to the photobooth!", 690, 360);
        fill(0);
        text('Key 3: Sepia', 700, 600);
        text('Key 4: Anaglyph 3D', 700, 620);
        text('Key 5: Psychedelic Colour', 700, 640);
        if(modeOfFilter === 'sepia'){
            image(photoBoothFilters(capturedImage), 700, 400, w, h); //first filter in the photobooth
            fill(150, 75, 0);
            text("sepia!", 755, 550);
        }
        else if(modeOfFilter === 'anaglyph-3D'){
            image(photoBoothFilters(capturedImage), 700, 400, w,h); //second filter in the photobooth
            fill(127, 0, 255);
            text("anaglyph 3D!", 740, 550);
        }
        else if(modeOfFilter === 'psychedelic-colour'){
            image(photoBoothFilters(capturedImage), 700, 400, w, h); //third filter in the photobooth
            fill(0, 100, 0);
            text("psychedelic colour!", 720, 550);
        } 
    }  
}

function takePicture(){
    //this is to save the current webcam frame
    capturedImage = video.get(); 

    //creating the respective sliders for the rgb threshold filters
    rSlider = createSlider(0, 255, 100);
    gSlider = createSlider(0, 255, 100);
    bSlider = createSlider(0, 255, 100);
    CMYslider = createSlider(0, 255, 100);
    HSVslider = createSlider(0, 360, 50, 1); //the hue threshold range: 0 - 360

    //positioning the sliders
    rSlider.position(10, 490);
    gSlider.position(200, 490);
    bSlider.position(390, 490);
    CMYslider.position(200, 830);
    HSVslider.position(390, 830);
}

function detectFaces(){
    image(faceCapture, 10, 710, w, h); //the second webcam video feed is being displayed

    //this is where the face capture data is being copied into the image buffer
    faceImg.copy(faceCapture, 0, 0, faceCapture.width, faceCapture.height, 0, 0, faceCapture.width, faceCapture.height);
    //this is where the face detection is being performed
    faces = detector.detect(faceImg.canvas);
    strokeWeight(2);
    stroke(255);
    noFill();

    for (var i=0; i<faces.length; i++){
        var face=faces[i];
        //if the confidence score is greater than 4, then 
        // I create a rectange that would be using 
        // the coordinates that is inside the specific phase
        if (face[4] > 4){
            
            let x = face[0] + 2;
            let y1 = face[1] + 710; //to detect the face rectangle
            let y = face[1];
            let w = face[2];
            let h = face[3];
            faceGreyFilter(x, y, w, h); //grayscale filter for the detected face
            faceCMYFilter(x, y, w, h); //CMY filter (colour space filter) on the detected face
            rect((x + 9.5), y1, w, h); //rectangle to show the detected face
            
        }  
    }
}

//key pressed function that will determine the filter being applied on the
//respective webcam image and the extensions: (photobooth) and polygon!
function keyPressed(){
    if(key === '1'){
        modeOfFilter = 'grayscale';
    }
    else if(key === '2'){
        modeOfFilter = 'CMY';
    }
    else if(key === '3'){
        modeOfFilter = 'sepia';
    }
    else if(key === '4'){
        modeOfFilter = 'anaglyph-3D';
    }
    else if(key === '5'){
        modeOfFilter = 'psychedelic-colour';
    }
    else if(key === '6'){
        modeOfFilter = 'polygon';
    }
}

//mouse pressed function to change the sides of the polygon
function mousePressed(){
    if(modeOfFilter === 'polygon'){
        shapeMode = (shapeMode % 7) + 3;
    }
}

