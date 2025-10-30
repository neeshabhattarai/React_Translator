import React, { useState } from 'react';
import '../index.css'; 


export default function Translate({apiKey}) {
const [text, setText] = useState('');
const [language, setLanguage] = useState('es'); 
const [translated, setTranslated] = useState('');
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);


const handleTranslate = async () => {
setLoading(true);
setError(null);
try {
const response = await fetch('https://deep-translate1.p.rapidapi.com/language/translate/v2', {
method: 'POST',
headers: {
'content-type': 'application/json',
'X-RapidAPI-Key': apiKey,
'X-RapidAPI-Host': 'deep-translate1.p.rapidapi.com',
},
body:JSON.stringify({
q: text,
source:"en",
target: language,
}),
});


const result = await response.json();
console.log(result);
if (result?.data?.translations?.translatedText[0]) {
setTranslated(result.data.translations.translatedText[0]);
} else {
setError('Unexpected response structure');
}
} catch (err) {
setError(err.message);
} finally {
setLoading(false);
}
};
return (
<div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
<div className="w-full max-w-xl bg-white rounded-xl shadow-lg p-6">
<h1 className="text-xl font-semibold text-center mb-4 text-gray-600">🌍 Text Translator</h1>


<label className="block text-gray-700 mb-2">Enter text in English:</label>
<textarea
className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
rows="4"
value={text}
onChange={(e) => setText(e.target.value)}
placeholder="Type text to translate..."
/>


<div className="flex items-center gap-3 mb-4">
<label className="text-gray-700">Translate to:</label>
<select
value={language}
onChange={(e) => setLanguage(e.target.value)}
className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
>
<option value="es">Spanish</option>
<option value="hi">Hindi</option>
<option value="ne">Nepali</option>
<option value="fr">French</option>
<option value="de">German</option>
<option value="ja">Japanese</option>
<option value="zh">Chinese</option>
</select>
<button
onClick={handleTranslate}
disabled={loading || !text.trim()}
className="ml-auto px-4 py-2 !bg-amber-600 text-white rounded-lg !hover:bg-amber-900 "
>
{loading ? 'Translating...' : 'Translate'}
</button>
</div>


{error && <div className="text-red-600 mb-2">⚠️ {error}</div>}


{translated && (
<div className="mt-4 p-3 bg-gray-100 rounded-lg border">
<h2 className="font-semibold mb-1">Translated Text:</h2>
<p className="text-gray-800">{translated}</p>
</div>
)}

</div>
</div>
);
}