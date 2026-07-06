import { Link } from "react-router-dom";

export default function Hero(){

return(

<section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">

<div className="max-w-6xl mx-auto text-center">

<h1 className="text-5xl font-bold">

Smarter Cities With AI

</h1>

<p className="mt-6 text-xl">

Report civic issues instantly using Google Gemini AI.

</p>

<Link to="/complaint">

<button className="mt-8 bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold">

Report Issue

</button>

</Link>

</div>

</section>

)

}