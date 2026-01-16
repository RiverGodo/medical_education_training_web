<template lang="html">
    <div class="download-item">
        <span>
          <span class="dscj-webfont-document"></span>
          <span class="filename">{{filename}}</span>
        </span>
        <a :href="href" download><span class="dscj-webfont-doenload-alt"></span></a>
    </div>
</template>
<script>
export default {
  props: {
    filename: {
      type: String,
      default: ""
    },
    href: {
      type: String,
      default: ""
    }
  }
};
</script>
<style lang="less" scoped>
.download-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 10px;
  padding-right: 10px;
  a {
    text-decoration: none;
  }
  background: #ffffff;
  border: 1px solid #cccccc;
  border-radius: 4px;
  width: 280px;
  height: 32px;
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  .dscj-webfont-document {
    color: #8492a6;
    margin-right: 8px;
  }
  .filename {
    width: 220px;
    display: inline-block;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: middle;
  }
  .dscj-webfont-doenload-alt {
    height: 15.8px;
    width: 14.7px;
    &::before {
      color: #8492a6;
    }
  }
}
</style>
