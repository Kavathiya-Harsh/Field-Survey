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

  // 1. Remove reanimated imports
  content = content.replace(/import\s+Animated(?:,\s*\{[^}]*\})?\s+from\s+['"]react-native-reanimated['"];?\n?/g, '');
  content = content.replace(/import\s+AnimatedIcon\s+from\s+['"]react-native-reanimated['"];?\n?/g, '');
  content = content.replace(/import\s*\{[^}]*FadeIn[^}]*\}\s*from\s+['"]react-native-reanimated['"];?\n?/g, '');

  // 2. Replace Animated.View -> View, etc
  content = content.replace(/Animated\.View/g, 'View');
  content = content.replace(/Animated\.Text/g, 'Text');
  content = content.replace(/Animated\.ScrollView/g, 'ScrollView');
  content = content.replace(/Animated\.Image/g, 'Image');

  // 3. Replace AnimatedPressable -> TouchableOpacity
  // But wait, what if they don't have TouchableOpacity imported? We should add it if missing and used.
  // We'll replace AnimatedPressable with TouchableOpacity.
  content = content.replace(/AnimatedPressable/g, 'TouchableOpacity');
  content = content.replace(/const\s+AnimatedPressable\s*=\s*Animated\.createAnimatedComponent\(Pressable\);\n?/g, '');

  // 4. Remove entering, exiting, layout props
  // Match entering={FadeInDown...} or entering={...}
  content = content.replace(/\s(entering|exiting|layout)=\{[^}]+\}/g, '');

  // 5. Remove shared values and animated styles declarations
  // These usually span multiple lines, let's remove single lines where they are defined, or we can just comment them out if they are multiline.
  // It's safer to just remove const scale = useSharedValue(1); etc.
  content = content.replace(/const\s+\w+\s*=\s*useSharedValue\([^)]*\);?\n?/g, '');
  content = content.replace(/const\s+\w+\s*=\s*useAnimatedStyle\(\(\)\s*=>\s*\(?\{[\s\S]*?\}\)?\);?\n?/g, '');

  // 6. Remove animatedStyle from styles arrays: style={[styles.foo, animatedStyle]} -> style={[styles.foo]}
  content = content.replace(/,\s*animatedStyle\s*\]/g, ']');
  content = content.replace(/\[animatedStyle\]/g, '[]');
  content = content.replace(/\bstyle=\{animatedStyle\}/g, '');

  // 7. Remove withSpring, withTiming handlers (like onPressIn={handlePressIn})
  // Usually handlePressIn is const handlePressIn = () => { scale.value = withSpring(0.9) }
  content = content.replace(/const\s+handlePress(In|Out)\s*=\s*\([^)]*\)\s*=>\s*\{[\s\S]*?\};?\n?/g, '');
  content = content.replace(/\sonPress(In|Out)=\{handlePress(In|Out)\}/g, '');

  // 8. Add TouchableOpacity import if we replaced AnimatedPressable but TouchableOpacity isn't imported
  if (originalContent.includes('AnimatedPressable') && !content.includes('TouchableOpacity') && !content.includes('import {') && content.includes('react-native')) {
     // A bit complex to do perfectly with regex, but we can just let tsc complain and fix manually if needed.
  }

  // 9. Remove any remaining interpolate, Extrapolation
  content = content.replace(/interpolate\([^)]+\)/g, '0'); // very naive but might work
  
  if (originalContent !== content) {
    fs.writeFileSync(file, content);
    console.log('Modified: ' + file);
  }
}
console.log('Done');
