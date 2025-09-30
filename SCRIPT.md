# Webinar script

## Links

* CKEditor: https://ckeditor.com/
  * Portal: https://portal.ckeditor.com/
  * Docs: https://ckeditor.com/docs/ckeditor5/latest/features/file-management/uploadcare.html
  * Demo: https://ckeditor.com/ckeditor-5/demo/image-optimizer/
    * Demo source code: https://github.com/ckeditor/ckeditor5-demos/tree/master/image-optimizer
* Uploadcare: https://uploadcare.com/
  * Docs: https://uploadcare.com/docs/

## Checklist

* Logout from portal.ckeditor.com
* Login to Bitwarden extension
* Check the localhost Keys
* Keycastr

## Agenda

* Introduction of both of us
* Intro into the agenda
  * Showcase demo on website https://ckeditor.com/ckeditor-5/demo/image-optimizer/
    * Start from the beginning ckeditor.com
* Log in to Portal
  * Briefly make on overview
  * Go to builder
  * Classic editor (NOT Starter)
  * Select uploadcare
  * Select select source editing, horizontal line
  * Allow balloon toolbar
* Run the editor
  * Implement the autosave functionality
  * Showcase the editor
  * Add the UploadCare PUB Key
* Show the docs: https://ckeditor.com/docs/ckeditor5/latest/features/file-management/uploadcare.html
  * Start from scratch ckeditor.com and go manually and show the old school way
  * And ask AI at the end as the new kid in the block

Load the data

```
	initialData: localStorage.getItem('CKEDITOR_DATA') ||
```

Save the data

```js
const editor = await ClassicEditor.create(document.querySelector('#editor'), editorConfig);

editor.model.document.on('change', () => {
	  localStorage.setItem('CKEDITOR_DATA', editor.getData());
});
```

Initial data

```html
<h2>
    <strong>Adidas "Vector 77" Sneaker</strong>
</h2>
<ul>
    <li data-list-item-id="ea0dfea8a666de32ca1ce2b39927eae7a">
        The Vector 77 Sneaker
    </li>
    <li data-list-item-id="e50a867778bfd48fca0bd7b936d759830">
        Adidas 'Nouveau Classic' Trainer
    </li>
    <li data-list-item-id="eeb222d4e58ef9762820642afcdf4f136">
        City-Stride Essential Sneaker
    </li>
</ul>
<p>
    <strong>Your Everyday Icon, Redefined.</strong>
</p>
<hr>
<h3>
    <strong>Main Product Description:</strong>
</h3>
<p>
    Meet the Vector 77. We took a timeless court silhouette and reimagined it for the now. Born from the legacy of champions and redesigned for the rhythm of the modern city, this is more than just a white sneaker—it's your new canvas. Crafted with a supple, premium upper and set on our legendary comfort sole, the Vector 77 moves with you, from your morning coffee run to wherever the night takes you. It's the clean, confident statement piece that completes any look, effortlessly.
</p>
<hr>
<h4>
    <strong>Feature List:</strong>
</h4>
<ul>
    <li data-list-item-id="e4d4dd086d5f84c786875d8413dca87dc">
        <strong>Timeless Design:</strong> A clean, minimalist aesthetic inspired by our archives, updated for today's style.
    </li>
    <li data-list-item-id="ed393327cd015df0bd7dd9f6a94dc6c8d">
        <strong>All-Day Comfort:</strong> Featuring the innovative Adi-Plush sockliner for responsive cushioning with every step.
    </li>
    <li data-list-item-id="e8f0d0119e715d10bf5bdff0c2519a34b">
        <strong>Premium Materials:</strong> Constructed from a high-grade synthetic leather for a soft feel and lasting durability.
    </li>
    <li data-list-item-id="eded4e05270a58c8196e5a700e9bc8e95">
        <strong>Superior Grip:</strong> A classic herringbone-patterned rubber outsole provides reliable traction on any surface.
    </li>
    <li data-list-item-id="e2877fa801d1c0f7874a3fabb9c8403e8">
        <strong>A Sustainable Choice:</strong> Made in part with recycled materials, as part of our commitment to help end plastic waste.
    </li>
</ul>
<hr>
<p>
    <strong>CUSHIONED FOR THE CONCRETE JUNGLE</strong>
</p>
<p>
    We know your day is a marathon, not a sprint. That's why we engineered the Vector 77 with an ultra-soft Cloudfoam midsole. This responsive cushioning absorbs impact and provides a pillowy-soft feel that lasts, giving you the energy to own your day from start to finish
</p>
<p>
    <strong>THE ULTIMATE STYLE STAPLE</strong>
</p>
<p>
    The beauty of the perfect white sneaker is its versatility. Pair the Vector 77 with cuffed denim for a classic weekend look, dress them up with tailored trousers for a smart-casual vibe, or rock them with athletic wear for a touch of courtside cool. They're not just shoes; they're the foundation of your personal style.
</p>
<hr>
<h4>
    <strong>Details &amp; Specifications:</strong>
</h4>
<ul>
    <li data-list-item-id="ed2c293dafd909402ec36d9d7c8d2eb2d">
        Regular fit
    </li>
    <li data-list-item-id="e1955318c56559a3c3b1e54308005cf9b">
        Lace closure
    </li>
    <li data-list-item-id="e543ea9e1c3cad923af0272f8d3be6bc0">
        Synthetic leather upper
    </li>
    <li data-list-item-id="edd42aebaba37b19eb8d2aafcee299a8e">
        Textile lining
    </li>
    <li data-list-item-id="e263457daaa2366e7cb2c9ea4572fd5d7">
        Cloudfoam midsole
    </li>
    <li data-list-item-id="efdff39f7c0cc1118ef35eb485891eca5">
        Rubber outsole
    </li>
    <li data-list-item-id="e8050c8dd7d08175c0ef3abb4432482a8">
        Color: Cloud White / Cloud White / Core Black
    </li>
    <li data-list-item-id="e65279253342926418d59a922010e0c3e">
        Product code: IG4598
    </li>
</ul>
```

------

