import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const selected = {
  "Abhay-Shukla-Resume.pdf": "a88219f68bb4eec7e7f50f9a76d9f5a9d36822eca469098c50aaa10f5e119e98",
  "assets/air.png": "87495a5d99b66208893000db8a5e5362ea9ee5eae6802090b7071d5ceb81ba50",
  "assets/bricolage-400.ttf": "b56db40c26850f83ba2ebffa1f7faa01e5ee4e55ac63decee1433de520a38483",
  "assets/bricolage-700.ttf": "913ee3631949ee1b4fb2601269412fca5775eb994d4f87be2c366c94ac123dc5",
  "assets/bricolage-800.ttf": "50fe1039eb3ff208d027a4867d3f53bd288bba76273a718578f7b3ec0feec388",
  "assets/bricolage-OFL.txt": "4b5a7d8f37f5602621c8a8d7358a6a2e71317e6c231c661e15aef0275d3e07ba",
  "assets/city.png": "a5b7063e854f9b3f97249f9abfaba77b9259bda9f06f712cde60efa1705b950d",
  "assets/desk.png": "35975e3120e8a17de2be0e266b504f858fa08a8d3477277720ad00568b4da529",
  "assets/grokking.mp4": "a450872c55869fed250f47889bbd5acb5b5eabffb666444deaaff02c5fe83967",
  "assets/icons/LICENSE.txt": "0fb3e11bd57e896c5a512afd64864d28a37de45d19835016c87ca1ad19ead969",
  "assets/icons/arrow-up-right.svg": "9dc30361a3c58216f02ffa3e20523651a36e34e0619d80eb785005e5bb8af8fb",
  "assets/icons/volume-mute.svg": "87995ea07e03579d10ee8b7b1a359f707986fddbb67d4bb3479255daaf681899",
  "assets/icons/volume-up.svg": "4a07d743109382be7330291068c50f64bdab3971e473ac34378ce08c6bf0a2a5",
  "assets/icr-studio.png": "1938ba69bea4cf064cb0aaf6435d88c85d2c1c09ccfcf382f407d2e168e56595",
  "assets/icr-walkthrough.mp4": "84661e5d7b7dc8bca55ac5ddf42cbb0ce852a3479f332f59ec8fb300c7650c8c",
  "assets/mira.mp3": "fb4e15ba02856afbc1a0be639899784a70f9878d0613dbe3d88dab43cfabcb35",
  "flight.css": "13ed2888da78628ed54dd2732bd3bcb7c89cd57c6498caf030766ed593a9fac6",
  "flight.js": "93ca6fdd3db49575f05f888b31b0f3399d113c01734dd11d3b0b49a0de4f5941",
  "guide.js": "c3144cf0eb8ed4780e27d43da2be262fa14602b71d65540de90b05411583171d",
  "index.html": "49cd1e9918361c57808279af85401f49e9fb4208138f85206146c0069c502e63",
  "projects.js": "b1f3138ccc11148ee416ec166f7e5d0fff3f91c4d9d28303e4fc42b6844fe025",
  "projects.json": "6486c5d2264dc10e613654ffa9306b9d2a7d6c7153b34f618bec12eb1540c0dc",
  "repos-snapshot.json": "66b931763bc8b1eb6b79ffcb20f3573c2ad70d16e66203c1d9ffa6a678270fa3"
};
test('landing output matches the selected Flight-Log ZIP', async () => {
  for (const [path, expected] of Object.entries(selected)) {
    const data = await readFile(new URL('../dist/'+path,import.meta.url));
    assert.equal(createHash('sha256').update(data).digest('hex'), expected, path);
  }
});
