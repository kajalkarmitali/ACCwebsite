import Prop1 from "../Prop1/Prop1"

const Video=()=>{
    return(
        <div>
            <Prop1 heading="ACC: Video Gallary" />
            <div className="">
                <div className="flex m-2 gap-3">
                    <div><iframe width="560" height="315" src="https://www.youtube.com/embed/HcOc7P5BMi4?si=yIdDPtAG4FIiHyA6" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
                    <div><iframe width="560" height="315" src="https://www.youtube.com/embed/_9mTJ84uL1Q?si=8QpqMl-ZBY03FIhg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
                    <div><iframe width="560" height="315" src="https://www.youtube.com/embed/VlPiVmYuoqw?si=GawoW51l54s0VMO-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
                </div>

                <div className="flex m-2 gap-3">
                    <div><iframe width="560" height="315" src="https://www.youtube.com/embed/HcOc7P5BMi4?si=yIdDPtAG4FIiHyA6" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
                    <div><iframe width="560" height="315" src="https://www.youtube.com/embed/_9mTJ84uL1Q?si=8QpqMl-ZBY03FIhg" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
                    <div><iframe width="560" height="315" src="https://www.youtube.com/embed/VlPiVmYuoqw?si=GawoW51l54s0VMO-" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
                </div>
            </div>

        </div>
    )
}
export default Video