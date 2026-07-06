import Navbar from "../components/Navbar";

export default function Complaint(){

return(

<>

<Navbar/>

<div className="max-w-3xl mx-auto mt-12 bg-white p-8 rounded-xl shadow">

<h2 className="text-3xl font-bold mb-8">

Report Civic Issue

</h2>

<input

className="border w-full p-3 mb-4"

placeholder="Title"

/>

<textarea

rows="6"

className="border w-full p-3"

placeholder="Describe your issue..."

></textarea>

<input

type="file"

className="mt-4"

/>

<button

className="bg-blue-700 text-white px-8 py-3 rounded mt-6"

>

Submit Complaint

</button>

</div>

</>

)

}