import Prop1 from '../Prop1/Prop1';
import './About.css'
const About =()=>{
    return(
        <div>
            <Prop1 heading="ACC: About us "/>
            <div className="flex Mdiv">

                <div>
                    <img className="img1" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUQhF4-vQjbI6gPs_OsDZ1Mdo-y78Z2X-Zlw&s" alt="Check your network" />
                </div>
                <div className="inf">
                    <h2>Key aspects of HTML:</h2>
                    <p>
                      Markup Language: HTML is a markup language, not a programming language. <br /> This means it uses tags to annotate text and other content, defining their structure and <br /> how they should be presented by web browsers.
                    <br />Structure of Web Content: HTML defines the organization of a webpage, <br />including headings, paragraphs, lists, links, images, and other multimedia elements. <br /> It provides the semantic meaning to content.
                    <br /> Markup Language: HTML is a markup language, not a programming language. <br /> This means it uses tags to annotate text and other content, defining their structure and <br /> how they should be presented by web browsers.
                    <br />Structure of Web Content: HTML defines the organization of a webpage, <br />including headings, paragraphs, lists, links, images, and other multimedia elements. <br /> It provides the semantic meaning to content.
                    <br /></p>
                </div>

            </div>

        </div>
    )
}
export default About;