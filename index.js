import { I18nManager } from 'react-native';
import { registerRootComponent } from 'expo';
import App from './App';

// Keep the left-to-right layout even if the phone language is Arabic.
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);

registerRootComponent(App);
