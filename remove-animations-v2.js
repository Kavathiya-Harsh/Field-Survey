const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const dirFile = path.join(dir, file);
    if (fs.statSync(dirFile).isDirectory()) {
      if (!dirFile.includes('node_modules') && !dirFile.includes('.git') && !dirFile.includes('.expo')) {
        filelist = walkSync(dirFile, filelist);
      }
    } else if (dirFile.endsWith('.tsx') || dirFile.endsWith('.ts')) {
      filelist.push(dirFile);
    }
  }
  return filelist;
};

const files = walkSync(process.cwd());

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  if (!content.includes('react-native-reanimated') && !content.includes('Animated')) {
    continue;
  }

  content = content.replace(/import\s+Animated(?:,\s*\{[^}]*\})?\s+from\s+['"]react-native-reanimated['"];?\n?/g, '');
  content = content.replace(/import\s+AnimatedIcon\s+from\s+['"]react-native-reanimated['"];?\n?/g, '');
  content = content.replace(/import\s*\{[^}]*\}\s*from\s+['"]react-native-reanimated['"];?\n?/g, '');

  content = content.replace(/<Animated\.View/g, '<View');
  content = content.replace(/<\/Animated\.View>/g, '</View>');
  
  content = content.replace(/<Animated\.Text/g, '<Text');
  content = content.replace(/<\/Animated\.Text>/g, '</Text>');
  
  content = content.replace(/<Animated\.ScrollView/g, '<ScrollView');
  content = content.replace(/<\/Animated\.ScrollView>/g, '</ScrollView>');
  
  content = content.replace(/<Animated\.Image/g, '<Image');
  content = content.replace(/<\/Animated\.Image>/g, '</Image>');

  content = content.replace(/<AnimatedPressable/g, '<TouchableOpacity');
  content = content.replace(/<\/AnimatedPressable>/g, '</TouchableOpacity>');
  content = content.replace(/const\s+AnimatedPressable\s*=\s*Animated\.createAnimatedComponent\(Pressable\);\n?/g, '');
  
  content = content.replace(/<AnimatedTouchable/g, '<TouchableOpacity');
  content = content.replace(/<\/AnimatedTouchable>/g, '</TouchableOpacity>');
  content = content.replace(/const\s+AnimatedTouchable\s*=\s*Animated\.createAnimatedComponent\(TouchableOpacity\);\n?/g, '');

  content = content.replace(/\s(entering|exiting|layout)=\{[^}]+\}/g, '');
  content = content.replace(/\s(entering|exiting|layout)=\{[^}]+\}\n/g, ''); // double cleanup just in case
  
  content = content.replace(/^.*useSharedValue.*$/gm, '');
  
  content = content.replace(/const\s+\w+\s*=\s*useAnimatedStyle\(\(\)\s*=>\s*\(\{[\s\S]*?\}\)\);?\n?/g, '');
  content = content.replace(/const\s+\w+\s*=\s*useAnimatedStyle\(\(\)\s*=>\s*\{[\s\S]*?return\s*\{[\s\S]*?\}\s*\}\);?\n?/g, '');

  content = content.replace(/^.*withSpring\(.*$/gm, '');
  content = content.replace(/^.*withTiming\(.*$/gm, '');
  content = content.replace(/^.*withSequence\(.*$/gm, '');
  content = content.replace(/^.*withDelay\(.*$/gm, '');
  content = content.replace(/^.*runOnJS\(.*$/gm, '');
  content = content.replace(/^.*opacity\.value\s*=.*$/gm, '');
  content = content.replace(/^.*scale\.value\s*=.*$/gm, '');
  content = content.replace(/^.*flashOpacity\.value\s*=.*$/gm, '');

  content = content.replace(/,\s*animatedStyle\s*\]/g, ']');
  content = content.replace(/\[\s*animatedStyle\s*\]/g, '[]');
  content = content.replace(/,\s*animatedContainerStyle\s*\]/g, ']');
  content = content.replace(/,\s*animatedCircleStyle\s*\]/g, ']');
  content = content.replace(/,\s*animatedCheckmarkStyle\s*\]/g, ']');
  content = content.replace(/,\s*animatedContentStyle\s*\]/g, ']');
  content = content.replace(/,\s*animatedOverlayStyle\s*\]/g, ']');
  content = content.replace(/\[\s*animatedContainerStyle\s*\]/g, '[]');
  content = content.replace(/\s*style=\{animatedStyle\}/g, '');

  if (content.includes('<TouchableOpacity') && !content.includes('TouchableOpacity') && content.includes('react-native')) {
     content = content.replace(/import\s+\{([^}]*)\}\s+from\s+['"]react-native['"]/, 'import { TouchableOpacity,  } from \'react-native\'');
  }

  if (originalContent !== content) {
    fs.writeFileSync(file, content);
    console.log('Modified: ' + file);
  }
}
console.log('Done');
