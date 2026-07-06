import Navbar from "../components/Navbar";

export default function Dashboard(){

return(

<>

<Navbar/>

<div className="max-w-6xl mx-auto py-12">

<h1 className="text-4xl font-bold mb-8">

Admin Dashboard

</h1>

<div className="grid md:grid-cols-3 gap-6">

<div className="bg-white p-6 rounded shadow">

<h2>Total Complaints</h2>

<p className="text-3xl font-bold">

128

</p>

</div>

<div className="bg-white p-6 rounded shadow">

<h2>Resolved</h2>

<p className="text-3xl font-bold">

94

</p>

</div>

<div className="bg-white p-6 rounded shadow">

<h2>Pending</h2>

<p className="text-3xl font-bold">

34

</p>

</div>

</div>

</div>

</>

)

}