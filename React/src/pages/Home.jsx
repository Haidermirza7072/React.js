import { homecontent } from "../layout/data";

function Home() {
    return (
        <div className="container my-5">
            <div className="row g-4">
                {homecontent.map((content, index) => (
                    <div className="col-md-4" key={index}>
                        <div className="card p-3">
                            <img src={content.image || "https://tse3.mm.bing.net/th/id/OIP.MCLzVoExgXPyNi_V5gb1AwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"}></img>
                            <h5>{content.title}</h5>
                            <p>{content.body}</p>
                        </div>
                    </div>
                ))}
            </div>git
        </div>
    );
}

export default Home;
