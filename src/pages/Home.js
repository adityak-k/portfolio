import profile from "../assets/profile.jpeg";

function Home() {
    return (
        <div className="container">
            <h1>My Portfolio</h1>

            <h2>About Me</h2>
            <p>
                Hi. I am Aditya Kadapa, a Aritificial Intelligence student interested in Web Development and Software Engineering. I am currently pursuing my Batchelors in Artificial Intelligence at Mahindra University, Hyderabad. I am passionate about learning new technologies and applying them to solve real-world problems.
            </p>

            <h2>Research Intrests</h2>
            <p>
                I am interested in Aritificial Intelligence, Web development, Gen AI and Software Engineering. 
            </p>

            <h2>Personal Details</h2>
            <p>Name : Aditya Kumar Kadapa</p>
            <p>Phone : 8374374929</p>
            <p>Personal Email : adikk2468@gmail.com</p>
            <p>College Email : se22uari007@mahindrauniversity.edu.in</p>
            <p>Skills : React, JavaScript, HTML, CSS, Python, Node.js</p>

            <h2>Profile Picture</h2>
            <img 
                src={profile}
                alt="Profile"
                width="150"
            />
        </div>
    );
}

export default Home;
