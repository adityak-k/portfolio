function Projects() {
    return (
        <div className="container">
            <h1>My Projects</h1>

            <div className="project">
                <h2>Student Information Webpage</h2>
                <p>A web-page created using React basics to display information about students.</p>
                <a href="https://github.com/adityak-k/Student-Info.git" target="_blank">
                View on GitHub
                </a>
            </div>

            <div className="project">
                <h2>College Admissions Page</h2>
                <p>A web-page created using React routing to handle navigation between different sections.</p>
                <a href="https://github.com/adityak-k/Routing-admissions.git" target="_blank">
                    View on GitHub
                </a>
            </div>

            <div className="project">
                <h2>ECommerce Application</h2>
                <p>An advanced react project showing e-commerce functionality.</p>
                <a href="https://github.com/adityak-k/ECommerce-app.git" target="_blank">
                    View on GitHub
                </a>
            </div>

            <div className="project">
                <h2>Humor Detector</h2>
                <p>An advanced NLP project to detect humor in text.</p>
                <a href="https://github.com/adityak-k/humor_detection_nlp.git" target="_blank">
                    View on GitHub
                </a>
            </div>
        </div>
    );
}

export default Projects;