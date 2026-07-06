import FeatureCard from "./FeatureCard";

export default function Features(){

return(

<section className="max-w-6xl mx-auto py-20">

<h2 className="text-4xl font-bold text-center">

Features

</h2>

<div className="grid md:grid-cols-3 gap-8 mt-12">

<FeatureCard
title="AI Complaint Summary"
desc="Gemini summarizes complaints automatically."
/>

<FeatureCard
title="Priority Detection"
desc="AI predicts complaint priority."
/>

<FeatureCard
title="Admin Dashboard"
desc="Authorities can manage complaints efficiently."
/>

</div>

</section>

)

}