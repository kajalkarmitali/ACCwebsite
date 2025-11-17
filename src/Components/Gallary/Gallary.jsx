import Prop1 from "../Prop1/Prop1";

const Gallary = () => {
  return (
    <div>
      <Prop1 heading='ACC : Photo Gallary'/>
      <div className="flex m-4 bg-red-100 justify-center">
        <div>
          <img
            className="m-10 pl-10"
            src="https://www.drupal.org/files/project-images/screenshot_361.png"
            alt="Loading"/>
          <center>
            <p>Tailwind CSS</p>
          </center>
        </div>
        <div>
          <img
            className="m-10 "
            src="https://www.drupal.org/files/project-images/screenshot_361.png"
            alt="Loading"/>
          <center>
            <p>React JS</p>
          </center>
        </div>
        <div>
          <img
            className="m-10 pr-10"
            src="https://www.drupal.org/files/project-images/screenshot_361.png"
            alt="Loading"/>
          <center>
            <p>Java Script</p>
          </center>
        </div>
      </div>

      <div className="flex m-4 bg-red-100 justify-center">
        <div>
          <img
            className="m-10 pl-10"
            src="https://www.drupal.org/files/project-images/screenshot_361.png"
            alt="Loading"/>
          <center>
            <p>HTML</p>
          </center>
        </div>
        <div>
          <img
            className="m-10 "
            src="https://www.drupal.org/files/project-images/screenshot_361.png"
            alt="Loading"/>
          <center>
            <p>CSS</p>
          </center>
        </div>
        <div>
          <img
            className="m-10 pr-10"
            src="https://www.drupal.org/files/project-images/screenshot_361.png"
            alt="Loading"/>
          <center>
            <p>C & CPP</p>
          </center>
        </div>
      </div>
    </div>
  );
};
export default Gallary;
