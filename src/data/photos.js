// Drawn profile pictures (fictional people), matched by contact or chat id.
const photos = {
  adam: require('../../assets/avatars/adam.jpg'),
  dana: require('../../assets/avatars/dana.jpg'),
  elias: require('../../assets/avatars/elias.jpg'),
  hana: require('../../assets/avatars/hana.jpg'),
  karim: require('../../assets/avatars/karim.jpg'),
  lina: require('../../assets/avatars/lina.jpg'),
  maya: require('../../assets/avatars/maya.jpg'),
  omar: require('../../assets/avatars/omar.jpg'),
  rami: require('../../assets/avatars/rami.jpg'),
  yara: require('../../assets/avatars/yara.jpg'),
  me: require('../../assets/avatars/me.jpg'),
  group_project: require('../../assets/avatars/group_project.jpg'),
  channel_daily: require('../../assets/avatars/channel_daily.jpg'),
};

// A private chat (`private_maya`) uses the photo of its contact (`maya`).
export const getPhoto = (id) => (id ? photos[id.replace('private_', '')] : undefined);
