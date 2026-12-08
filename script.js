const stories = {
  alaska: {chapter: "Chapter 01 · Minnesota to Alaska", title: "Alaska Adventure", copy: "My dad set out on an extraordinary journey from Minnesota to Alaska. I’ve heard parts of this story many times over the years. Here, he recalls his journey, including traveling by ferry, and shares his memories of that adventure in his own words."},
  vietnam: {chapter: "Chapter 02 · Vietnam", title: "The Story He Brought Home", copy: "This can be a quieter chapter, shaped by what he wants to share rather than by an attempt to tell the entire history of the war. His words, pauses, and chosen details will guide its form."},
  boeing: {chapter: "Chapter 03 · Boeing", title: "Building Something New", copy: "On September 30, 1968, Boeing unveiled its first 747 jumbo jet in Everett, Washington. Among the many people who helped bring this aircraft to life was my dad. I was just two years old at the time. Here, he shares his memories of working on the first 747."},
  climbing: {chapter: "Chapter 04 · Northwest Arkansas", title: "The Climber and the Caver", copy: "Photographs, locations, and his own explanation of what drew him underground and up rock faces can turn this chapter into an exploration of curiosity, risk, and reinvention."},
  storyteller: {chapter: "Chapter 05 · A lifetime of words", title: "The Storyteller", copy: "At the end of a conversation about something else, my dad began talking about storytelling. He started reciting a poem but couldn't remember the rest. By coincidence, I had a copy. Here is that unedited part of our conversation, alongside all four pages of the complete poem."},
  father: {chapter: "Chapter 06 · Our family", title: "The Father He Chose to Be", copy: "This is Leslie's chapter as much as his. It can weave together family photographs, her narration, and his memories of deciding to become a father—ending on the idea at the center of the entire project: he chose us."}
};
const dialog = document.querySelector('#storyDialog');
const dialogChapter = document.querySelector('#dialogChapter');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogCopy = document.querySelector('#dialogCopy');
const placeholder = document.querySelector('#storyPhotoPlaceholder');
const chapterPhoto = document.createElement('figure');
chapterPhoto.style.cssText = 'margin:0 0 2rem';
chapterPhoto.hidden = true;
const chapterImage = document.createElement('img');
chapterImage.style.cssText = 'display:block;width:100%;height:auto;border:1px solid var(--line)';
const chapterCredit = document.createElement('figcaption');
chapterCredit.style.cssText = 'font-size:.85rem;margin-top:.5rem;opacity:.85';
chapterPhoto.append(chapterImage,chapterCredit);
placeholder.after(chapterPhoto);
const alaskaRecording = document.querySelector('#alaskaRecording');
alaskaRecording.querySelector('h3').textContent = 'In His Own Words';
alaskaRecording.querySelector('p').textContent = 'Listen to my dad tell the story in his own words.';
const alaskaCredit = document.createElement('p');
alaskaCredit.style.cssText = 'font-size:.9rem;line-height:1.5';
alaskaCredit.textContent = 'Video landscape photograph: Sirko82/Shutterstock.com. Image used under license from Shutterstock.com; illustrative, not from his original journey.';
alaskaRecording.querySelector('video').after(alaskaCredit);
const boeingRecording = document.createElement('div');
boeingRecording.id = 'boeingRecording';
boeingRecording.hidden = true;
boeingRecording.innerHTML = `<h3>In His Own Words</h3>
<p>Working on the First 747</p>
<video id="boeingVideo" controls playsinline preload="none" poster="images/boeing-chapter.jpg" aria-label="Working on the First 747 recording" style="display:block;width:100%;max-width:100%;height:auto;margin:1rem 0;">
<source src="video/working-on-the-first-747.mp4" type="video/mp4"><a href="video/working-on-the-first-747.mp4">Open the video</a></video>
<p style="font-size:.85rem">Video photograph: Minh K Tran/Shutterstock.com. Image used under license from Shutterstock.com.</p>
<p><a class="begin-link" href="https://www.historylink.org/File/1565" target="_blank" rel="noopener noreferrer">Explore the historic 747 rollout on HistoryLink ↗</a></p>`;
alaskaRecording.after(boeingRecording);
const chapterPhotos = {
 alaska: {src:'images/alaska-chapter.jpg',alt:'A ferry docked in Skagway, Alaska',credit:'Ferry at Skagway, Alaska · Stories In Light/Shutterstock.com. Illustrative photograph, not from his original journey.'},
 boeing: {src:'images/boeing-chapter.jpg',alt:'Boeing 747 aircraft',credit:'Boeing 747 at the Museum of Flight · Minh K Tran/Shutterstock.com. Used for illustrative purposes.'}
};
const storyMedia = [...dialog.querySelectorAll('audio, video')];
function pauseStoryMedia(){storyMedia.forEach(media=>media.pause());}
document.querySelectorAll('.story-button').forEach(button=>{
 button.addEventListener('click',()=>{
  const key=button.dataset.story, story=stories[key];
  if(!story)return;
  pauseStoryMedia();
  dialogChapter.textContent=story.chapter;
  dialogTitle.textContent=story.title;
  dialogCopy.textContent=story.copy;
  const hasRecording=key==='storyteller', hasAlaska=key==='alaska', hasBoeing=key==='boeing';
  alaskaRecording.hidden=!hasAlaska;
  boeingRecording.hidden=!hasBoeing;
  document.querySelector('#storyRecording').hidden=!hasRecording;
  document.querySelector('#storyAudioComing').hidden=hasRecording||hasAlaska||hasBoeing;
  placeholder.hidden=hasRecording||hasAlaska||hasBoeing;
  const photo=chapterPhotos[key];
  chapterPhoto.hidden=!photo;
  if(photo){chapterImage.src=photo.src;chapterImage.alt=photo.alt;chapterCredit.textContent=photo.credit;}
  else {chapterImage.removeAttribute('src');chapterCredit.textContent='';}
  dialog.showModal();dialog.scrollTop=0;
 });
});
document.querySelector('#dialogClose').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',pauseStoryMedia);
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
storyMedia.forEach(media=>media.addEventListener('play',()=>storyMedia.forEach(other=>{if(other!==media)other.pause();})));
const indexIntro=document.querySelector('#stories .section-heading p:last-child');
if(indexIntro)indexIntro.textContent='Each chapter brings together his memories, photographs, and the pieces of history we can still recover. More stories will be added as our conversations continue.';
// Original poem transcriptions and order from the current repository.
const poems = [
{title:"To My Children",text:`If perhaps someday
I become senile.
Bare with me, as
I bore with you
Through the senility
Of your youth.`,original:"images/to-my-children-original.jpg",audio:""},
{title:"Listen",text:`Listen, can you hear it.
Listen carefully, its there.
Maybe if you were to sit.
Sit quietly now, its everywhere.
Its the sound of death.
Yes someone is dying.
You can feel his breath.
Listen, his soul is crying.
Someone spoke of violence.
I'm not sure what was said.
Now you can hear the silence.
The dying man must be dead.`,original:"images/listen-original.jpg",audio:""},
{title:"Lefty",note:"My dad wrote this poem for me. I don't remember what prompted it.",text:`There was an old man called lefty.
He was short and just a bit hefty.
He had a left handed handle on a
Left-handed hoe
And he'd hoe only weeds in the left-
Handed rows.
There in a row that lefty had hoed
He spotted what looked like a left-
Handed toad.
Now,left-handed toads aren't easy
To spy.
They have regular warts and toadish
Type eyes.
But sure as there's left-handed clouds
In the skies.
Left-handed toads eat left-handed flies.

Old lefty's garden was one of a kind.
There were left-handed melons on left-
Handed vines.
There were left-handed potatoes
With left-handed eyes
But there was only one toad which eats
Left-handed flies.
Now, there in the middle stands lefty's
Scarecrow
That would scare only left-handed crows
As you know.
As for left-handed crows, they aren't
Easy to scare
But scare them he did, out of their
Underware.
This story could go on for hours on end
But I've taken enough of your time my
Friend
For bending an ear is what I do best
So I better stop now while there is
Story LEFT.`,original:"images/lefty-original.jpg",audio:""},
{title:"Rainbows and Flowers",text:`Rainbows and flowers, the color of my love.
Minutes and hours spent thinking of my love.

The breath of spring that greens the grass
And brings the morning dew
Is but one of the many things reminding me of you.
The twinkle in a childs eyes is but love in disguise
And innocence can do no wrong, don't you know.

Well, there are times within my mind
Although I search I can't find
The words to discribe how I fell.

But when it comes to a perfect love
Simple words are not enough
Actions make memories forever.

So come with me and we'll share love
Underneath the stars above
And we'll watch the sun rise together.
Rainbows and flowers, minutes and hours,
The Twinkle in a childs eyes reminds me of you.`,original:"images/rainbows-and-flowers-original.jpg",audio:""}
];
const poemDialog=document.querySelector('#poemDialog');
const poemAudio=document.querySelector('#poemAudio');
const poemAudioWrap=document.querySelector('#poemAudioWrap');
const poemAudioNote=document.querySelector('#poemAudioNote');
const poemOriginal=document.querySelector('#poemOriginal');
const poemNote=document.querySelector('#poemNote');
poems.forEach(poem=>{
 const button=document.createElement('button');button.type='button';button.className='poem-select';
 const title=document.createElement('span');title.className='poem-select-title';title.textContent=poem.title;
 const arrow=document.createElement('span');arrow.className='poem-select-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';button.append(title,arrow);
 button.addEventListener('click',()=>{
 document.querySelector('#poemTitle').textContent=poem.title;poemNote.textContent=poem.note||'';poemNote.hidden=!poem.note;
 document.querySelector('#poemText').textContent=poem.text;poemOriginal.href=poem.original;
 if(poem.audio){poemAudio.src=poem.audio;poemAudioWrap.hidden=false;poemAudioNote.hidden=true;}else{poemAudio.removeAttribute('src');poemAudioWrap.hidden=true;poemAudioNote.hidden=false;}
 poemDialog.showModal();});document.querySelector('#poemList').append(button);
});
document.querySelector('#poemClose').addEventListener('click',()=>poemDialog.close());
poemDialog.addEventListener('click',event=>{if(event.target===poemDialog)poemDialog.close();});
poemDialog.addEventListener('close',()=>{poemAudio.pause();poemAudio.currentTime=0;});
const menuButton=document.querySelector('#menuButton'),nav=document.querySelector('#siteNav');
menuButton.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
const progressBar=document.querySelector('#progressBar');
window.addEventListener('scroll',()=>{const available=document.documentElement.scrollHeight-window.innerHeight;progressBar.style.width=`${available>0?window.scrollY/available*100:0}%`;},{passive:true});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
const galleryDialog=document.querySelector('#galleryDialog');
const galleryLinks=[...document.querySelectorAll('.gallery-link')];
let galleryActive=0;let galleryVisible=galleryLinks;
const galleryPrev=document.querySelector('#galleryPrev'),galleryNext=document.querySelector('#galleryNext');
function showGalleryPhoto(){const link=galleryVisible[galleryActive];const img=document.querySelector('#galleryFull');img.src=link.href;img.alt=link.dataset.caption;document.querySelector('#galleryCaption').textContent=link.dataset.caption;document.querySelector('#galleryCount').textContent=`${galleryActive+1} / ${galleryVisible.length}`;galleryPrev.disabled=galleryActive===0;galleryNext.disabled=galleryActive===galleryVisible.length-1;}
function moveGallery(delta){const next=galleryActive+delta;if(next>=0&&next<galleryVisible.length){galleryActive=next;showGalleryPhoto();}}
galleryLinks.forEach(link=>link.addEventListener('click',e=>{if(!galleryDialog.showModal)return;e.preventDefault();galleryActive=galleryVisible.indexOf(link);showGalleryPhoto();galleryDialog.showModal();}));
document.querySelector('#galleryClose').addEventListener('click',()=>galleryDialog.close());galleryPrev.addEventListener('click',()=>moveGallery(-1));galleryNext.addEventListener('click',()=>moveGallery(1));galleryDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();moveGallery(-1);}if(e.key==='ArrowRight'){e.preventDefault();moveGallery(1);}});galleryDialog.addEventListener('click',e=>{if(e.target===galleryDialog)galleryDialog.close();});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('.gallery-group').forEach(g=>g.hidden=filter!=='All'&&g.dataset.group!==filter);galleryVisible=galleryLinks.filter(l=>!l.closest('.gallery-group').hidden);}));
