
import friend1 from "../assets/friend1.jpg";
import friend2 from "../assets/friend2.jpg";
import friend3 from "../assets/friend3.jpg";
import friend4 from "../assets/friend4.jpg";
import friend5 from "../assets/friend5.jpg";
import friend6 from "../assets/friend6.jpg";
import friend7 from "../assets/friend7.jpg";
import friend8 from "../assets/friend8.jpg";
import friend9 from "../assets/friend9.jpg";
import Friend from "./friend.jsx";
import Hero from "./Hero.jsx";
import Paragrav from "./Paragrav.jsx";

const friends = [
    friend1, friend2, friend3, friend4, friend5,
    friend6, friend7, friend8, friend9];

const Main = () => {
    return (
        <main className="clearfix">
            <section className="float-start w-25 m-3">
                <Hero/>
            </section>
            <section className="float-end w-50 row border border-warning rounded-bottom-4 ms-2 me-0">
                <h2 className="col-sm-12 text-center">Dream team</h2>
                <Friend friends={friends}/>
            </section>
            <section className="float-start w-75 m-3">
                {/*<Paragrav/>*/}
            </section>
            <Paragrav/>
        </main>
    )
}
export default Main;