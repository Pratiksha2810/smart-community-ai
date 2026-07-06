export default function FeatureCard({title,desc}){

return(

<div className="bg-white shadow-lg rounded-xl p-6">

<h2 className="text-xl font-bold mb-4">

{title}

</h2>

<p>

{desc}

</p>

</div>

)

}

