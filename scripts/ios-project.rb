# Adjusts the Xcode project Capacitor generates (called by scripts/ios-setup.sh).
begin
  require 'xcodeproj'
rescue LoadError
  Gem.paths = { 'GEM_PATH' => [Gem.user_dir, *Gem.path].join(File::PATH_SEPARATOR) }
  require 'xcodeproj'
end

proj = Xcodeproj::Project.open(File.expand_path('../ios/App/App.xcodeproj', __dir__))
target = proj.targets.find { |t| t.name == 'App' } or abort('App target not found')

target.build_configurations.each do |c|
  s = c.build_settings
  s['TARGETED_DEVICE_FAMILY'] = '1'
  s['CODE_SIGN_STYLE'] = 'Automatic'
  s['DEVELOPMENT_TEAM'] = ENV['APPLE_TEAM_ID'] if ENV['APPLE_TEAM_ID'] && !ENV['APPLE_TEAM_ID'].empty?
end
# The app's own Swift files (copied in by ios-setup.sh): the talk-to-text plugin and the screen that loads it
group = proj.main_group.children.find { |g| g.display_name == 'App' } or abort('App group not found')
Dir[File.expand_path('../native/ios/App/*.swift', __dir__)].map { |f| File.basename(f) }.sort.each do |name|
  next if group.files.any? { |f| f.path == name }
  target.source_build_phase.add_file_reference(group.new_reference(name))
end
proj.save

# Use that screen instead of Capacitor's plain one, so the plugin is registered
sb = File.expand_path('../ios/App/App/Base.lproj/Main.storyboard', __dir__)
xml = File.read(sb)
unless xml.include?('customClass="RulebookViewController"')
  out = xml.sub(/<viewController\b[^>]*customClass="CAPBridgeViewController"[^>]*>/) do |tag|
    tag.sub('customClass="CAPBridgeViewController"', 'customClass="RulebookViewController"')
       .sub(/\s+customModule="[^"]*"/, '').sub(/\s+customModuleProvider="[^"]*"/, '')
       .sub('customClass="RulebookViewController"', 'customClass="RulebookViewController" customModule="App" customModuleProvider="target"')
  end
  abort('Main.storyboard: Capacitor view controller not found') if out == xml
  File.write(sb, out)
end
puts 'Xcode project updated'
