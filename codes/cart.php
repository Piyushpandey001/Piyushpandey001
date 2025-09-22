<!DOCTYPE html>
<html lang="en">
<style>
    * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 0;
    font-family: sans-serif;
    background-attachment: fixed;
}

header {
    /* height: 70px; */
    /* max-width: 90%; */
    margin: auto;
    box-sizing: border-box;
    border-radius: 3px;
    /* border: 2px solid green; */
    background: rgb(255, 230, 0);
}

.logo {

    /* height: 50px; */
    font-size: 25px;
    line-height: 50px;
    padding: 0 10px;
    box-sizing: border-box;
    float: left;
    /* font-weight: 700; */
    text-decoration: none;
}

.logo img {
    width: 90%;
    height: 90%;
    margin-top: 3px;
    color: black;
}

nav {
    float: right;
    /* position: fixed; */
}

nav ul {
    margin: 0;
    padding: 20px;
    display: flex;
  
}

nav ul li {
    list-style: none;
}

nav ul li a {
    text-decoration: none;
    /* margin: 15px; */
    width: 100px;
    padding: 10px;
    color: black;
    font-weight: 600;
}

nav ul li a:hover {
    text-decoration: none;
    margin: 5px;
    width: 100px;
    border-radius: 10px;
    color: rgb(255, 255, 255);
    background-color: #ff9e9e;
    font-weight: 600;
}

</style>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Own Food</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"
        integrity="sha512-iBBXm8fW90+nuLcSKlbmrPcLa0OT92xO1BIsZ+ywDWZCvqsWgccV3gFoRBv0z+8dLJgyAHIhR35VZc2oM/gI1w=="
        crossorigin="anonymous" />
    <!-- <link rel="stylesheet" href="all.min.css"> -->
    <link rel="stylesheet" type="text/css" href="style.css">
    <link rel="stylesheet" href="Rindex.css">

</head>

<body>
    <header>
        <div class="logo">
            <img src="logo.png" alt="">
        </div>
        
        <nav>
            <ul>
                <li><a href="#" class="active  ">Home<img src="icon/home.png" class="imgicon"></a></li>
                <li><a href="# " class=" ">cart<img src="icon/cart.png" class="imgicon"></a></li>
                <li><a href="#item" class=" ">Services</a></li>
            </ul>
        </nav>
    </header>
</body>
</html>