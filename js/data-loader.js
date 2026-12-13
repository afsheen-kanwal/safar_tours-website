function safarFixImages(node) {
  if (Array.isArray(node)) { node.forEach(safarFixImages); return node; }
  if (node && typeof node === 'object') {
    Object.keys(node).forEach((k) => {
      if (k === 'image' && typeof node[k] === 'string') node[k] = safarImg(node[k]);
      else safarFixImages(node[k]);
    });
  }
  return node;
}


const DataLoader = (() => {
  const baseDataPath = window.location.pathname.includes('/pages/')
    ? '../data/'
    : './data/';

  async function fetchJson(fileName) {
    const response = await fetch(`${baseDataPath}${fileName}`);
    if (!response.ok) {
      throw new Error(`Failed to load ${fileName} (HTTP ${response.status})`);
    }
    return safarFixImages(await response.json());
  }

  return {
    getPackages: () => fetchJson('packages.json'),
    getHotels: () => fetchJson('hotels.json'),
    getReviews: () => fetchJson('reviews.json')
  };
})();